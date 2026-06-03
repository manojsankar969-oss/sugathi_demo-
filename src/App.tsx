import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { RoomOptions } from "./components/sections/RoomOptions";
import { LifestyleGallery } from "./components/sections/LifestyleGallery";
import { NearbyLandmarks } from "./components/sections/NearbyLandmarks";
import { ResidentExperience } from "./components/sections/ResidentExperience";
import { HowItWorks } from "./components/sections/HowItWorks";
import { FAQ } from "./components/sections/FAQ";
import { Contact } from "./components/sections/Contact";
import { DiagonalBackground } from "./components/ui/DiagonalBackground";

function App() {
  return (
    <>
      <DiagonalBackground />
      <Navbar />
      <main>
        <Hero />
        <RoomOptions />
        <LifestyleGallery />
        <WhyChooseUs />
        <NearbyLandmarks />
        <ResidentExperience />
        <HowItWorks />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
