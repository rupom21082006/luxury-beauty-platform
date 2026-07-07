const testimonials = [
  {
    name: "Ananya Roy",
    role: "Bride",
    review:
      "Absolutely amazing experience! My bridal makeup stayed flawless all day.",
  },
  {
    name: "Priya Das",
    role: "Party Client",
    review:
      "Professional, friendly, and the makeup looked stunning in photos.",
  },
  {
    name: "Sneha Gupta",
    role: "Model",
    review:
      "The attention to detail and luxury products made all the difference.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#FAF8F4] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="uppercase tracking-[5px] text-[#C9A96E]">
            Testimonials
          </p>

          <h2 className="mt-4 font-serif text-5xl font-bold">
            What Our Clients Say
          </h2>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-xl"
            >
              <div className="mb-6 text-5xl text-[#C9A96E]">★★★★★</div>

              <p className="leading-8 text-gray-600">
                "{item.review}"
              </p>

              <h3 className="mt-8 font-serif text-2xl">
                {item.name}
              </h3>

              <p className="text-[#C9A96E]">
                {item.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}