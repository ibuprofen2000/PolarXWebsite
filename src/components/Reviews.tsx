import { useState } from "react";
import { TestimonialCard } from "@/components/ui/testimonial-cards";

// Original PolarX testimonials, kept verbatim.
const testimonials = [
  {
    id: 1,
    testimonial:
      "He Remade A Script For Me, And Did Flawless. 100% recommend, quality work every time.",
    author: "Swervo · The Ave Roleplay Owner",
    image:
      "https://r2.fivemanage.com/N1fYoVarDZnyIqil4E8tu/489cb5bd570e3127505566b10dd2d761.webp",
  },
  {
    id: 2,
    testimonial:
      "PolarX Does Good Work On My Server. Great Scripts & Clean Code.",
    author: "Bank · Chicago Chronicles Owner",
    image:
      "https://r2.fivemanage.com/N1fYoVarDZnyIqil4E8tu/a736a6876383577afb2da29fe333743c.webp",
  },
  {
    id: 3,
    testimonial:
      "10/10 fast work, Great At His Craft — 10/10 Must Buy Again.",
    author: "Fancy · Streets Of Houston Owner",
  },
];

export function Reviews() {
  const [positions, setPositions] = useState<string[]>([
    "front",
    "middle",
    "back",
  ]);

  const handleShuffle = () => {
    const newPositions = [...positions];
    newPositions.unshift(newPositions.pop() as string);
    setPositions(newPositions);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="card card-section" id="reviews">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-title section-title--center">
            What clients <em className="serif-em">say.</em>
          </h2>
          <div className="grid place-content-center overflow-hidden py-10">
            <div className="relative -ml-[100px] h-[450px] w-[350px] md:-ml-[175px]">
              {testimonials.map((t, index) => (
                <TestimonialCard
                  key={t.id}
                  {...t}
                  handleShuffle={handleShuffle}
                  position={positions[index]}
                />
              ))}
            </div>
            <p className="mt-4 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
              Drag the top card left to shuffle
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
