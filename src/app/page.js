import { Benefits } from "./components/home/Benefits";
import { Footer } from "./components/home/Footer";
import { Navbar } from "./components/home/Navbar";
import { Process } from "./components/home/Process";
import { Services } from "./components/home/Services";
import { WeAre } from "./components/home/WeAre";

export default function Home() {
  return (
    <>
     <Navbar/>
     <WeAre/>
     <Process/>
     <Services/>
     <Benefits/>

     <Footer/>
    </>
  );
}
