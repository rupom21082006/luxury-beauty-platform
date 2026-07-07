import Image from "next/image";
import Link from "next/link";

const portfolio = [
  {
    id: 1,
    title: "Bridal Makeup",
    image: "/images/portfolio/portfolio-1.jpg",
  },
  {
    id: 2,
    title: "Party Makeup",
    image: "/images/portfolio/portfolio-2.jpg",
  },
  {
    id: 3,
    title: "Reception Look",
    image: "/images/portfolio/portfolio-3.jpg",
  },
  {
    id: 4,
    title: "Fashion Shoot",
    image: "/images/portfolio/portfolio-4.jpg",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="uppercase tracking-[5px] text-[#C9A96E]">
            Portfolio
          </p>

          <h2 className="mt-4 font-serif text-5xl font-bold">
            Our Recent Work
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-600">
            Every makeover is crafted with precision, elegance, and attention to detail.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {portfolio.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl border border-[#E8DCC7]"
            >
              <div className="relative h-[350px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl">{item.title}</h3>

                <Link
                  href="/portfolio"
                  className="mt-4 inline-block text-[#C9A96E]"
                >
                  View Gallery →
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}