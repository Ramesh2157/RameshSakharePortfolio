import React from "react";
import Particles from "react-tsparticles";

function Particle() {
  return (
    <Particles
      id="tsparticles"
      params={{
        particles: {
          number: {
            value: 160,
            density: {
              enable: true,
              value_area: 1500,
            },
          },
          line_linked: {
            enable: false,
            opacity: 0.03,
          },
          move: {
            direction: "right",
            speed: 0.05,
          },
          color: {
            value: ["#ffffff", "#ff4081", "#7c4dff"], // Gradient colors
          },
          shape: {
            type: ["circle", "triangle", "star"],
          },
          size: {
            value: 1,
          },
          opacity: {
            anim: {
              enable: true,
              speed: 1,
              opacity_min: 0.05,
            },
          },
        },
        interactivity: {
          // events: {
          //   onclick: {
          //     enable: true,
          //     mode: "push",
          //   },
          // },
          // modes: {
          //   push: {
          //     particles_nb: 1,
          //   },
          // },
          events: {
                    onHover: {
                      enable: true,
                      mode: ["grab", "bubble"],
                    },
                    onClick: {
                      enable: true,
                      mode: "repulse",
                    },
                    resize: true,
                  },
                  modes: {
                    grab: {
                      distance: 200,
                      links: {
                        opacity: 0.5,
                      },
                    },
                    bubble: {
                      distance: 250,
                      size: 8,
                      duration: 2,
                      opacity: 0.8,
                    },
                    repulse: {
                      distance: 200,
                      duration: 0.4,
                    },
                    push: {
                      quantity: 4,
                    },
                    remove: {
                      quantity: 2,
                    },
                  },
        },
        retina_detect: true,
      }}
    />


  );
}

export default Particle;
