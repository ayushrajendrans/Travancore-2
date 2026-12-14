import { architecturalImages } from "../data/site";
import { SectionHeading } from "../components/SectionHeading";

const benefits = ["Energy Efficient", "Low Maintenance", "Noise Reduction", "Long Lasting"];

export function About() {
  return (
    <section id="about" className="surface-grid px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative">
          <img src={architecturalImages.about} alt="White uPVC casement window with visible frame, glazing and hardware" className="aspect-[4/5] w-full object-cover" />
          <div className="absolute -bottom-6 -right-3 border border-accent/40 bg-black/[0.82] p-6 shadow-premium backdrop-blur sm:-right-6">
            <p className="font-display text-5xl text-accent">10+</p>
            <p className="text-sm uppercase tracking-[0.22em] text-bone/80">Years Experience</p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="About Travancore UPVC"
            title="Architectural systems for refined modern spaces."
            copy="Travancore UPVC specializes in premium-quality uPVC windows and doors, glass works, partitions, and luxury architectural solutions."
          />
          <p className="mt-6 text-base leading-8 text-mist">
            From ultra-slim aluminium sliding systems and glass facades to designer laminated doors and ACP cladding, our solutions bring together durability, energy efficiency, weather resistance, thermal comfort, noise reduction and modern aesthetics.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {benefits.map((item) => (
              <div key={item} className="premium-panel border border-accent/25 p-4 text-center text-sm font-bold text-bone">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
