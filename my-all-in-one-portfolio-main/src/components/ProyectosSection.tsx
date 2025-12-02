import { Card, CardContent } from "@/components/ui/card";
import ticwarsLogo from "@/assets/ticwars-logo.png";
import studyortLogo from "@/assets/studyort-logo.png";
import iddoLogo from "@/assets/iddo-logo.png";

const ProyectosSection = () => {
  const projects = [
    {
      name: "TICWARS",
      description: "Videojuego relacionado al TEG inspirado en la cultura TIC",
      logo: ticwarsLogo,
      type: "logo",
      bgColor: "bg-white",
    },
    {
      name: "STUDYORT",
      description: "Plataforma educativa para gestión de estudios",
      logo: studyortLogo,
      type: "logo",
      bgColor: "bg-[#6B6B6B]",
    },
    {
      name: "IDDO",
      description: "Fintech para menores de 13 años con fines educativos",
      logo: iddoLogo,
      type: "logo",
      bgColor: "bg-white",
    },
  ];

  return (
    <section id="proyectos" className="min-h-screen py-20 relative overflow-hidden">
      {/* Decorative top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-sage to-transparent" />

      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-sage/20 px-8 py-4 rounded-full mb-8">
              <h2 className="text-4xl font-bold text-foreground">Proyectos Especializados</h2>
            </div>
          </div>

          <div className="bg-sage/10 rounded-3xl p-10 mb-20">
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card
                  key={project.name}
                  className="bg-card border-sage/20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                    <div className={`w-48 h-48 rounded-2xl ${project.bgColor} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform ${project.name === 'IDDO' ? 'p-8' : 'p-6'}`}>
                      <img 
                        src={project.logo} 
                        alt={`${project.name} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug">{project.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProyectosSection;
