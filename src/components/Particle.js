import React from "react";
import Particles from "react-tsparticles";

const particleOptions = {
  fullScreen: { enable: false },
  particles: {
    number: { value: 140, density: { enable: true, area: 1500 } },
    color: { value: ["#ffffff", "#c95bf5", "#7c4dff", "#ff4081"] },
    shape: { type: ["circle", "triangle", "star"] },
    size: { value: { min: 0.5, max: 1.5 } },
    opacity: { value: { min: 0.2, max: 0.65 } },
    move: { enable: true, speed: 0.12 },
  },
  detectRetina: true,
};

function Particle() {
  return <Particles id="tsparticles" aria-hidden="true" params={particleOptions} />;
}

export default Particle;
