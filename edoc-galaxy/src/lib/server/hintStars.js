import { db } from "../db";
import { starTotals } from "./profileSummary";

// Plan Day 37: Bolt's hints cost stars (hint 1 = 1, hint 2 = 2, hint 3 = 4;
// the execution service reports the cost, see backend/app/schemas/hint.py).
// The stars come out of the pilot's balance: stars earned (best rating per
// encounter, the same figure the profile shows) minus stars already spent on
// hints (the HintSpend table). The balance never goes below 0: a hint is
// blocked when the balance is lower than its cost. Asking a level again is
// free, because it already has a HintSpend row.

/** Stars left to spend. Never below 0, even if ratings were ever lowered. */
export function starBalance(earned, spent) {
  return Math.max(0, earned - spent);
}

/** The highest hint level this pilot has been given for this encounter (0 = none). */
export async function highestHintLevel(userId, encounterId, client = db) {
  const { _max } = await client.hintSpend.aggregate({
    where: { userId, encounterId },
    _max: { level: true }
  });
  return _max.level ?? 0;
}

async function balanceIn(client, userId) {
  const [attempts, spent] = await Promise.all([
    client.attempt.findMany({ where: { userId, stars: { not: null } }, select: { encounterId: true, stars: true } }),
    client.hintSpend.aggregate({ where: { userId }, _sum: { stars: true } })
  ]);
  const earned = starTotals(attempts, 0).earned;
  const spentStars = spent._sum.stars ?? 0;
  return { earned, spent: spentStars, balance: starBalance(earned, spentStars) };
}

/** `{ earned, spent, balance }` for the profile and the hints route. */
export function getStarBalance(userId) {
  return balanceIn(db, userId);
}

/**
 * Charge `cost` stars for hint `level` of `encounterId`, if the pilot can
 * afford it. Runs in one transaction holding a per-pilot lock, so two hint
 * requests at once can't both spend the same stars.
 *
 * Returns `{ ok: true, charged, balance }`, where `charged` is 0 if this level
 * was already paid for (asked again, or a double click that lost the race),
 * or `{ ok: false, balance }` when the balance is below the cost.
 */
export function spendStarsForHint(userId, encounterId, level, cost) {
  return db.$transaction(async (tx) => {
    // Held until the transaction ends. Wrapped in a SELECT 1 because Prisma
    // can't read the void that pg_advisory_xact_lock returns.
    await tx.$queryRaw`SELECT 1 FROM (SELECT pg_advisory_xact_lock(hashtext(${userId}))) AS l`;

    const paid = await tx.hintSpend.findUnique({
      where: { userId_encounterId_level: { userId, encounterId, level } },
      select: { id: true }
    });
    const { balance } = await balanceIn(tx, userId);
    if (paid || cost === 0) return { ok: true, charged: 0, balance };
    if (balance < cost) return { ok: false, balance };

    await tx.hintSpend.create({ data: { userId, encounterId, level, stars: cost } });
    return { ok: true, charged: cost, balance: balance - cost };
  });
}
