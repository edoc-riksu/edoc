import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
    readSessionToken,
    SESSION_COOKIE_NAME,
} from "../../../../lib/server/sessionToken";
import { highestHintLevel, spendStarsForHint } from "../../../../lib/server/hintStars";
import { sharedRateLimit } from "../../../../lib/server/rateLimit";
import { withErrorLogging } from "../../../../lib/logger";

const BACKEND_URL =
    process.env.EXECUTION_API_URL ||
    process.env.NEXT_PUBLIC_EXECUTION_API_URL ||
    "http://localhost:8000";

const HINT_LEVELS = 3;

/**
 * Plan Day 37: one of Bolt's hints, paid for in stars.
 *
 * The execution service holds the hint text and says what the level costs
 * (1, 2 or 4 stars; 0 if the pilot already has it). This route holds the
 * pilot's star balance: it tells the service which levels the pilot already
 * has, deducts the cost, and blocks the hint (HTTP 402, no text) when the
 * balance is below the cost.
 *
 * Body: `{ encounter_id, level }`. Response: the service's hint, with
 * `cost.stars` set to what was actually charged and `balance.stars` left.
 */
export const POST = withErrorLogging(async function POST(request) {
    const cookieStore = await cookies();
    const userId = readSessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value);
    if (!userId) {
        return NextResponse.json({ error: "Please sign in to ask Bolt for a hint." }, { status: 401 });
    }

    const limited = await sharedRateLimit(`hint:${userId}`, { limit: 30, windowMs: 5 * 60 * 1000 });
    if (!limited.allowed) {
        return NextResponse.json(
            { error: "Too many hint requests. Please wait a moment.", retryAfter: Math.ceil(limited.retryAfterMs / 1000) },
            { status: 429 }
        );
    }

    const body = await request.json().catch(() => null);
    const encounterId = body?.encounter_id;
    const level = body?.level;
    if (
        typeof encounterId !== "string" ||
        !/^[a-z]+-\d{3}$/.test(encounterId) ||
        !Number.isInteger(level) ||
        level < 1 ||
        level > HINT_LEVELS
    ) {
        return NextResponse.json({ error: "Invalid encounter ID or hint level." }, { status: 400 });
    }

    const highestLevelAsked = await highestHintLevel(userId, encounterId);

    let response;
    try {
        response = await fetch(`${BACKEND_URL}/api/v1/encounters/${encounterId}/hints`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ level, highest_level_asked: highestLevelAsked }),
            cache: "no-store",
        });
    } catch {
        return NextResponse.json({ error: "The hint service is unavailable." }, { status: 502 });
    }
    const hint = await response.json().catch(() => null);

    // 404 (no such encounter) and 409 (ask the earlier level first) pass through.
    if (!response.ok || !hint) {
        return NextResponse.json(hint || { error: "The hint service is unavailable." }, { status: response.status || 502 });
    }

    const cost = hint.cost?.stars;
    if (!Number.isInteger(cost) || cost < 0 || typeof hint.text !== "string") {
        console.error("Hint service sent an unexpected response:", { encounterId, level });
        return NextResponse.json({ error: "The hint service is unavailable." }, { status: 502 });
    }

    const spend = await spendStarsForHint(userId, encounterId, level, cost);
    if (!spend.ok) {
        // No hint text: the pilot hasn't paid for it.
        return NextResponse.json(
            {
                error: `Not enough stars: this hint costs ${cost} and you have ${spend.balance}.`,
                code: "NOT_ENOUGH_STARS",
                cost: { stars: cost },
                balance: { stars: spend.balance },
            },
            { status: 402 }
        );
    }

    return NextResponse.json({
        ...hint,
        cost: { stars: spend.charged },
        balance: { stars: spend.balance },
    });
}, "POST /api/approach/hints");
