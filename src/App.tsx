import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { RoomOptions } from "./components/sections/RoomOptions";
import { Amenities } from "./components/sections/Amenities";
import { LifestyleGallery } from "./components/sections/LifestyleGallery";
import { NearbyLandmarks } from "./components/sections/NearbyLandmarks";
import { ResidentExperience } from "./components/sections/ResidentExperience";
import { HowItWorks } from "./components/sections/HowItWorks";
import { FAQ } from "./components/sections/FAQ";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <RoomOptions />
        <Amenities />
        <LifestyleGallery />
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
