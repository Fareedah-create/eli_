import Header from "../components/Header.tsx";
import Hero from "../components/Hero.tsx";
import Ribbon from "../components/Ribbon.tsx";
import PillarsSection from "../components/PillarsSection.tsx";
import DepartmentsSection from "../components/DepartmentsSection.tsx";
import TeamsSection from "../components/TeamsSection.tsx";
import JoinSection from "../components/JoinSection.tsx";
import Footer from "../components/Footer.tsx";

export default function LandingPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ribbon />
        <PillarsSection />
        <DepartmentsSection />
        <TeamsSection />
        <JoinSection />
      </main>
      <Footer />
    </>
  );
}
