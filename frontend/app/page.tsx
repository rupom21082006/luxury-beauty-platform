 import MainLayout from "@/components/layout/MainLayout";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
    </MainLayout>
  );
}