import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ExperienciaSection from "@/components/ExperienciaSection";
import DeporteSection from "@/components/DeporteSection";
import ProyectosSection from "@/components/ProyectosSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ExperienciaSection />
        <DeporteSection />
        <ProyectosSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
