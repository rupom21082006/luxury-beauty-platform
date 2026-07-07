import Link from "next/link";

export default function About() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left Image */}
        <div className="flex justify-center">
          <div className="flex h-[550px] w-[420px] items-center justify-center rounded-[30px] border-4 border-[#C9A96E] bg-[#E8C4C4] text-center text-gray-500">
            About Image
          </div>
        </div>

        {/* Right Content */}
        <div>
          <span className="uppercase tracking-[5px] text-[#C9A96E]">
            About RH Beauty Studio
          </span>

          <h2 className="mt-4 font-serif text-5xl font-bold leading-tight text-[#1C1410]">
            Beauty Crafted with Passion & Elegance
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-600">
            At RH Beauty Studio, we specialize in luxury bridal makeup,
            party glam, editorial looks, and personalized beauty
            experiences. Every client receives a premium experience
            tailored to their unique style.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-4xl font-bold text-[#C9A96E]">500+</h3>
              <p className="mt-2 text-gray-600">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#C9A96E]">8+</h3>
              <p className="mt-2 text-gray-600">Years Experience</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#C9A96E]">250+</h3>
              <p className="mt-2 text-gray-600">Bridal Makeovers</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#C9A96E]">100%</h3>
              <p className="mt-2 text-gray-600">Premium Products</p>
            </div>
          </div>

          <Link
            href="/about"
            className="mt-10 inline-block rounded-full bg-[#C9A96E] px-8 py-4 font-medium transition hover:opacity-90"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}