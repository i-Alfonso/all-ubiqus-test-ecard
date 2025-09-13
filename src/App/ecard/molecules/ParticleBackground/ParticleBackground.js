import React, { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export function ParticleBackground({particleOptions}) {

  const particlesInit = useCallback(main => {
    loadFull(main);
  }, []);

  return (
    <Particles init={particlesInit} options={particleOptions} />
  );
}
