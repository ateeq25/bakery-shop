import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import FeaturedProducts from "./sections/FeaturedProducts";
import CustomOrders from "./sections/CustomOrders";
import About from "./sections/About";
import HowItWorks from "./sections/HowItWorks";
import Testimonials from "./sections/Testimonials";
import Reveal from "../../components/Reveal/Reveal";

export default function Home() {
  return (
    <>
      <Hero />

      <Reveal>
        <Categories />
      </Reveal>

      <Reveal>
        <FeaturedProducts />
      </Reveal>

      <Reveal>
        <CustomOrders />
      </Reveal>

      <Reveal>
        <About />
      </Reveal>

      <Reveal>
        <HowItWorks />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>
    </>
  );
}
