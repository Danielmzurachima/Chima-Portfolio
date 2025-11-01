import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function Hero() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <section id="home" className="hero-section vh-100">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fpsLimit: 60,
          particles: {
            number: { value: 50, density: { enable: true, area: 800 } },
            color: { value: "#0BC63B" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: { min: 1, max: 4 }, random: true },
            move: { enable: true, speed: 1, direction: "none", outModes: "bounce" },
            links: { enable: true, distance: 150, color: "#0BC63B", opacity: 0.2, width: 1 },
          },
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" }, onClick: { enable: true, mode: "push" } },
          },
          detectRetina: true,
        }}
      />
      {/* Your Hero content goes here */}
    </section>
  );
}
export default Hero;