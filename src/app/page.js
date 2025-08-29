import { Benefits } from "./components/home/Benefits";
import { Contacts } from "./components/home/Contacts";
import { FAQ } from "./components/home/FAQ";
// import { FooterCopy } from "./components/home/FooterCopy";
import { Footer } from "./components/home/Footer";
import Motion from "./components/home/Motion";
import { Navbar } from "./components/home/Navbar";
import { Plans } from "./components/home/Plans";
import { Process } from "./components/home/Process";
import { Radison } from "./components/home/Radison";
import { Services } from "./components/home/Services";
import { Testimonials } from "./components/home/Testimonials";
import { WeAre } from "./components/home/WeAre";

export default function Home() {
  return (
    <>
      <Navbar />
      <WeAre />
      <Process />
      <Services />
      <Benefits />
      <Plans />
      <Testimonials />
      <Contacts />
      <FAQ />
      <Radison />
      <Footer />
      {/* <FooterCopy /> */}

      <Motion />
    </>
  );
}
