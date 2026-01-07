import Facilities from "@/components/facilitie";
import Hero from "@/components/hero";
import History from "@/components/history";
import Hotels from "@/components/hotels";
import Location from "@/components/location";
import Testimonial from "@/components/testimonals";

export default function Home() {
  return (
    <main>
      <Hero />
      <Hotels/>
      <Facilities/>
      <History/>
      <Testimonial/>
      <Location/>
    </main>
  );
}