// components/ParticlesBackground.tsx
import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import type { Engine, Container } from "tsparticles-engine";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(
    async (container: Container | undefined) => {
      console.log(container);
    },
    [],
  );

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      loaded={particlesLoaded}
      options={{
        fullScreen: {
          zIndex: -1,
        },
        emitters: [
          {
            position: {
              x: 25, // Adjust X position for the first emitter
              y: 100, // Y position remains at the bottom
            },
            rate: {
              quantity: 2,
              delay: 0.15,
            },
          },
          {
            position: {
              x: 75, // Adjust X position for the second emitter
              y: 100, // Y position remains at the bottom
            },
            rate: {
              quantity: 2,
              delay: 0.15,
            },
          },
        ],
        particles: {
          color: {
            value: ["#949594", "#FFFFFE"], // Confetti colors
          },
          move: {
            decay: 0.05,
            direction: "top",
            enable: true,
            gravity: {
              enable: true,
              acceleration: 0.1, // Increase this value to adjust the launch height
            },
            outModes: {
              top: "none",
              default: "destroy",
            },
            speed: {
              min: 50,
              max: 150, // Increase max speed to launch particles higher
            },
          },
          number: {
            value: 0,
          },
          opacity: {
            value: 1,
          },
          rotate: {
            value: {
              min: 0,
              max: 360,
            },
            direction: "random",
            animation: {
              enable: true,
              speed: 30,
            },
          },
          tilt: {
            direction: "random",
            enable: true,
            value: {
              min: 0,
              max: 360,
            },
            animation: {
              enable: true,
              speed: 30,
            },
          },
          size: {
            value: 10,
            animation: {
              enable: true,
              startValue: "min",
              count: 1,
              speed: 16,
              sync: true,
            },
          },
          roll: {
            darken: {
              enable: true,
              value: 25,
            },
            enlighten: {
              enable: true,
              value: 25,
            },
            enable: true,
            speed: {
              min: 5,
              max: 15,
            },
          },
          wobble: {
            distance: 30,
            enable: true,
            speed: {
              min: -7,
              max: 7,
            },
          },
          shape: {
            type: ["circle", "square"],
            options: {},
          },
        },
        responsive: [
          {
            maxWidth: 1024,
            options: {
              particles: {
                move: {
                  speed: {
                    min: 33,
                    max: 66,
                  },
                },
              },
            },
          },
        ],
      }}
    />
  );
};

export default ParticlesBackground;
