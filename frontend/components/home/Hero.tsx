import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#FAF8F4]">
      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-between gap-12 px-6 py-20 lg:flex-row">

        {/* Left Content */}
        <div className="max-w-xl">
          <p className="mb-4 uppercase tracking-[6px] text-[#C9A96E]">
            Luxury Makeup Studio
          </p>

          <h1 className="font-serif text-5xl font-bold leading-tight text-[#1C1410] md:text-7xl">
            Elevate Your Beauty with Timeless Elegance
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Bridal, Party, Editorial, and Luxury Makeup services tailored to
            make every moment unforgettable.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/booking"
              className="rounded-full bg-[#C9A96E] px-8 py-4 font-medium transition hover:opacity-90"
            >
              Book Appointment
            </Link>

            <Link
              href="/portfolio"
              className="rounded-full border border-[#C9A96E] px-8 py-4 transition hover:bg-[#C9A96E] hover:text-white"
            >
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          <div className="flex h-[500px] w-[380px] items-center justify-center rounded-[40px] border-4 border-[#C9A96E] bg-[#E8C4C4] text-center text-gray-600">
            Hero Image
            <br />
            (We'll replace this with your image later)
          </div>
        </div>

      </div>
    </section>
  );
}