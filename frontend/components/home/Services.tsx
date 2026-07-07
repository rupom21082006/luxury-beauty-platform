import { Sparkles, Crown, Gem, Heart, Camera, Brush } from "lucide-react";

const services = [
  {
    icon: Crown,
    title: "Bridal Makeup",
    desc: "Luxury bridal makeup for your special day.",
    price: "From ₹12,999",
  },
  {
    icon: Sparkles,
    title: "Party Makeup",
    desc: "Elegant makeup for parties and celebrations.",
    price: "From ₹2,999",
  },
  {
    icon: Brush,
    title: "HD Makeup",
    desc: "Flawless HD makeup for photography.",
    price: "From ₹4,999",
  },
  {
    icon: Gem,
    title: "Airbrush Makeup",
    desc: "Premium airbrush finish with long-lasting wear.",
    price: "From ₹6,999",
  },
  {
    icon: Heart,
    title: "Hair Styling",
    desc: "Luxury hairstyles for every occasion.",
    price: "From ₹1,999",
  },
  {
    icon: Camera,
    title: "Fashion Makeup",
    desc: "Editorial and photoshoot makeup.",
    price: "From ₹5,999",
  },
];

export default function Services() {
  return (
    <section className="bg-[#FAF8F4] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="uppercase tracking-[5px] text-[#C9A96E]">
            Our Services
          </p>

          <h2 className="mt-4 font-serif text-5xl font-bold">
            Luxury Beauty Services
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-600">
            Experience premium makeup and beauty services designed to make
            every occasion unforgettable.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-[#E8DCC7] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#C9A96E]/20">
                  <Icon className="text-[#C9A96E]" size={32} />
                </div>

                <h3 className="font-serif text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 text-gray-600">
                  {service.desc}
                </p>

                <p className="mt-6 font-semibold text-[#C9A96E]">
                  {service.price}
                </p>

                <button className="mt-8 rounded-full bg-[#C9A96E] px-6 py-3 font-medium transition hover:opacity-90">
                  Book Now
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}