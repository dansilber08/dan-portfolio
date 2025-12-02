import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "experiencia", "deporte", "proyectos"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2C2C2C] backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6 text-sm">
              <span className="text-white font-semibold">Redes:</span>
              <a href="https://instagram.com/dansilberrr" target="_blank" rel="noopener noreferrer" className="text-white hover:text-sage-light transition-colors">
                @Dansilberrr
              </a>
              <span className="text-white/50">Dansilberrr</span>
              <span className="text-white/30">Dansilberrr</span>
            </div>
          </div>
          
          <nav className="flex gap-2 bg-[#7A9084] rounded-full p-1">
            {[
              { id: "home", label: "Home" },
              { id: "experiencia", label: "Experiencia" },
              { id: "deporte", label: "Deporte" },
              { id: "proyectos", label: "Mis Proyectos" },
            ].map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full transition-all ${
                  activeSection === item.id
                    ? "bg-[#A8BFB3] text-charcoal hover:bg-[#A8BFB3]"
                    : "text-white hover:bg-[#8FA89A]"
                }`}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
