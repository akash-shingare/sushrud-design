
import {
  Compass,
  Layers3,
  Leaf,
  Lightbulb,
} from "lucide-react";

const values = [
  {
    number: "01",
    icon: Compass,
    title: "Purposeful Design",
    description:
      "Every design decision begins with understanding the people, place and purpose behind a space.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Material Honesty",
    description:
      "We appreciate natural materials, authentic textures and details that become more beautiful with time.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "We explore ideas with curiosity, bringing fresh perspectives to every architectural challenge.",
  },
  {
    number: "04",
    icon: Leaf,
    title: "Sensitive Spaces",
    description:
      "We consider light, landscape, climate and context to create spaces that feel connected to their surroundings.",
  },
];

export default function StudioValues() {
  return (
    <section className="bg-[#191a17] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#d9a66d]" />
              <span className="text-[10px] tracking-[0.22em] text-[#d9a66d]">
                WHAT GUIDES US
              </span>
            </div>

            <h2 className="max-w-xl font-serif text-[clamp(40px,5vw,66px)] leading-[1.05] tracking-[-0.04em]">
              The values behind
              <span className="text-[#d9a66d]"> every space.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-white/55 lg:justify-self-end">
            Good architecture is not defined by appearance alone.
            It is shaped by intention, thoughtful decisions and
            the relationship between people and place.
          </p>
        </div>

        <div className="mt-16 grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.number}
                className="group border-b border-r border-white/15 p-7 transition-colors duration-300 hover:bg-white/[0.04] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] tracking-widest text-[#d9a66d]">
                    / {value.number}
                  </span>

                  <Icon
                    size={25}
                    strokeWidth={1.2}
                    className="text-[#d9a66d] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <h3 className="mt-12 font-serif text-2xl text-white">
                  {value.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-white/50">
                  {value.description}
                </p>

                <div className="mt-9 h-px w-10 bg-[#d9a66d] transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
