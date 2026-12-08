
const gallery = [
  {
    number: "01",
    title: "Architecture",
    category: "FORM & STRUCTURE",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    title: "Interiors",
    category: "TEXTURE & MATERIAL",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    title: "Details",
    category: "LIGHT & EXPERIENCE",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function StudioGallery() {
  return (
    <section className="bg-[#eeeae2] px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32 xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] tracking-[0.23em] text-[#a28360]">
              OUR DESIGN LANGUAGE
            </span>

            <h2 className="mt-5 font-serif text-[clamp(38px,5vw,62px)] tracking-[-0.04em] text-[#191a17]">
              Thought in every detail.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77736c]">
            A closer look at the forms, materials and spaces that
            inspire the way we think about architecture.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {gallery.map((item) => (
            <div key={item.number} className="group">
              <div className="relative overflow-hidden bg-[#d8d2c7]">
                <div
                  role="img"
                  aria-label={`${item.title} architectural photography`}
                  className="aspect-[4/5] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${item.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 text-[10px] tracking-widest text-white">
                  / {item.number}
                </span>

                <div className="absolute bottom-6 left-6">
                  <span className="text-[9px] tracking-[0.2em] text-white/70">
                    {item.category}
                  </span>

                  <h3 className="mt-2 font-serif text-3xl text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
