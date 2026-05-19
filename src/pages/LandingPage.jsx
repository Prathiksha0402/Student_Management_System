import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import RoleDashboards from "../components/RoleDashboards";
import Modules from "../components/Modules";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import BackgroundEffects from "../components/BackgroundEffects";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <BackgroundEffects />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <RoleDashboards />
        <Modules />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
