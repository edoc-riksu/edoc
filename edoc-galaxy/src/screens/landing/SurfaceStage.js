"use client";

import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "../../context/AuthContext";
import SurfaceScene from "../../art/SurfaceScene";
import SurfaceScene3D from "../../art/SurfaceScene3D";
import { webglAvailable } from "../../art/FlightScene3D";
import { modelsFor } from "../result/suitModels";
import SurfaceExplorer from "./SurfaceExplorer";

/** The 3D surface, with the signed-in pilot's own explorer (in the suit they equipped) standing next to the ship. */
function Scene3D({ severity, calm, onHover, onPick, onFail }) {
  const { user } = useAuth();
  const models = user ? modelsFor(user.explorer) : null;
  const explorerUrl = models ? (user.suit === "starfarer" ? models.starfarer : models.base) : null;
  return <SurfaceScene3D severity={severity} calm={calm} explorerUrl={explorerUrl} onHover={onHover} onPick={onPick} onFail={onFail} />;
}

/**
 * The surface after landing. With WebGL it is the 3D scene (the landing's own world, so the last frame of the descent flows into
 * it); without, the flat painted surface with the hangar figure drawn on top, exactly as before.
 */
export default function SurfaceStage({ severity, calm, onHover, onPick }) {
  const [gl, setGl] = useState(null);
  useEffect(() => setGl(webglAvailable()), []);
  if (gl === null) return null;
  if (gl)
    return (
      <AuthProvider>
        <Scene3D severity={severity} calm={calm} onHover={onHover} onPick={onPick} onFail={() => setGl(false)} />
      </AuthProvider>
    );
  return (
    <>
      <SurfaceScene severity={severity} calm={calm} onHover={onHover} onPick={onPick} />
      <SurfaceExplorer calm={calm} />
    </>
  );
}
