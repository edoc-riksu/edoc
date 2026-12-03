"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthProvider, useAuth } from "../../context/AuthContext";
import ModuleCleared from "./ModuleCleared";
import SuitUnlocked from "./SuitUnlocked";
import { moduleClearedProps } from "./moduleProps";
import { suitUnlockedProps } from "./suitProps";

/**
 * What a pilot sees after clearing the last encounter of a module: "Module cleared", and if the module earned the Starfarer
 * suit, "New suit unlocked" after it. Equip Suit takes them to the hangar (which does the equipping and saving); Later, or a
 * module with no suit, ends the sequence.
 *
 *   celebration  what celebrationFor() returned: { info, suit }
 *   planetName   shown above "Module cleared"
 *   nextLabel    the button on the module scene when no suit follows (defaults to "Next: <next module>" or "Back to the module map");
 *                with a suit to show next it says "Continue"
 *   onFinish     the sequence is over: the screen decides where the pilot goes next
 *
 * It wraps itself in an AuthProvider to read the pilot's explorer, like the surface does, so any screen can show it.
 */
function Sequence({ celebration, planetName, nextLabel, onFinish, muted, calm }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [stage, setStage] = useState("module");
  const { info, suit } = celebration;
  const module = { title: info.title, encounterCount: info.total };
  const props = moduleClearedProps({
    module,
    cleared: info.solved,
    total: info.total,
    planetId: info.planetId,
    planetName,
    reward: suit ? `New suit unlocked: ${suit.name}` : "",
    nextTitle: info.next?.title
  });

  if (stage === "suit" && suit && !loading) {
    return (
      <SuitUnlocked
        {...suitUnlockedProps({ suit, moduleName: info.title, explorer: user?.explorer })}
        onEquip={() => router.push("/hangar")}
        onLater={onFinish}
        muted={muted}
        calm={calm}
      />
    );
  }
  return (
    <ModuleCleared
      {...props}
      nextLabel={suit ? "Continue" : nextLabel || props.nextLabel}
      onContinue={() => (suit ? setStage("suit") : onFinish())}
      muted={muted}
      calm={calm}
    />
  );
}

export default function ClearCelebration(props) {
  return (
    <AuthProvider>
      <Sequence {...props} />
    </AuthProvider>
  );
}
