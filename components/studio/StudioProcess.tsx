
import {
  Search,
  PencilRuler,
  DraftingCompass,
  Hammer,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Search,
    description:
      "Understanding your vision, requirements, site context and the possibilities of the space.",
  },
  {
    number: "02",
    title: "Conceptualise",
    icon: LightbulbIcon,
    description:
      "Exploring creative directions, spatial concepts, materials and the overall design language.",
  },
  {
    number: "03",
    title: "Develop",
    icon: DraftingCompass,
    description:
      "Refining the design through drawings, detailing, material selection and careful coordination.",
  },
  {
    number: "04",
    title: "Realise",
    icon: Hammer,
    description:
      "Bringing the design to life through thoughtful execution and attention to detail.",
  },
];

function LightbulbIcon() {
  return <PencilRuler size={25} strokeWidth={1.2} />;
}

export default function StudioProcess() {
  return (
    <section className="bg-[#f5f2ec] px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <span className="text-[10px] tracking-[0.25em] text-[#a28360]">
            FROM VISION TO REALITY
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-[clamp(38px,5vw,62px)] leading-[1.08] tracking-[-0.04em] text-[#191a17]">
            A thoughtful process.
            <span className="text-[#b99a73]"> A meaningful result.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#77736c]">
            Every project follows a considered journey, where
            creativity and precision come together at every stage.
          </p>
        </div>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#d9a66d]">
                    {step.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9a66d]/50 text-[#9c7a55]">
                    <Icon size={22} strokeWidth={1.3} />
                  </div>
                </div>

                <div className="h-px w-full bg-[#d5cfc4]">
                  <div className="h-px w-12 bg-[#d9a66d]" />
                </div>

                <h3 className="mt-7 font-serif text-2xl text-[#191a17]">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-xs text-xs leading-7 text-[#77736c]">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <span className="absolute -bottom-6 right-0 hidden text-[#c2b6a5] lg:block">
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
