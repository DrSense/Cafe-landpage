import Navbar from "./Components/Navbar.jsx";
import HeroSection from "./Components/HeroSection.jsx";
import FeatureSection from "./Components/FeatureSection.jsx";
import WorkFlow from "./Components/WorkFlow.jsx";
import Testimonials from "./Components/OurMission.jsx";
import Footer from "./Components/Footer.jsx";
import Benefits from "./Components/Benefits.jsx";
import ContactMeSection from "./Components/ContactMeSection.jsx";

function App() {

  return (
    <>
      <Navbar />
      <div className="pt-20">
        <HeroSection/>
        <FeatureSection/>
        <WorkFlow/>
        <Benefits/>
        <Testimonials/>
        <ContactMeSection/>
        <Footer/>
      </div>
    </>
  )
}

export default App
