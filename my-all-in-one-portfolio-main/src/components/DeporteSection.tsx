import { Card, CardContent } from "@/components/ui/card";
import soccerPhoto from "@/assets/soccer-photo.png";
import teachingPhoto1 from "@/assets/teaching-photo-1.png";
import teachingPhoto2 from "@/assets/teaching-photo-2.png";

const DeporteSection = () => {
  return (
    <section id="deporte" className="min-h-screen py-20 relative overflow-hidden bg-[#E8E5D8]">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-16 text-charcoal">Deporte</h2>
        <div className="max-w-5xl mx-auto">
          {/* Image card with organic frame */}
          <div className="relative mb-12 animate-scale-in">
            <div className="absolute -inset-4 bg-gradient-to-br from-sage/20 to-cream/20 rounded-3xl blur-xl" />
            <Card className="relative overflow-hidden border-sage/30 shadow-2xl">
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={soccerPhoto}
                  alt="Dan como arquero en acción"
                  className="w-full h-full object-cover"
                />
              </div>
            </Card>
          </div>

          {/* Content card */}
          <Card className="bg-card border-sage/20 shadow-lg">
            <CardContent className="p-10">
              <h3 className="text-3xl font-bold mb-6 text-foreground">Actividad Deportiva</h3>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Actualmente desempeño el rol de arquero titular y subcapitán en la categoría juveniles del club 
                Sociedad Hebraica Argentina. Ocupo esta posición desde los 3 años y he mantenido un compromiso 
                constante con el club, que ha sido una parte esencial de mi vida deportiva y personal. A lo largo 
                de estos años, tuve la oportunidad de participar en numerosos campeonatos, finales y competencias 
                que me exigieron disciplina, esfuerzo y dedicación. Viví momentos de alegría, triunfo y celebración, 
                pero también situaciones difíciles que me enseñaron a superar la frustración y a enfrentar los 
                desafíos con resiliencia. Gracias a esta experiencia deportiva, desarrollé habilidades de liderazgo, 
                trabajo en equipo y autocontrol, fundamentales para mi crecimiento tanto dentro como fuera de la cancha.
              </p>
            </CardContent>
          </Card>

          {/* Teaching section */}
          <div className="mt-16 bg-sage/10 rounded-3xl p-10">
            <div className="flex justify-center mb-8">
              <div className="bg-sage-dark px-8 py-3 rounded-2xl">
                <h3 className="text-2xl font-bold text-primary-foreground">Enseñanza</h3>
              </div>
            </div>
            
            <div className="grid md:grid-cols-[1fr_1.5fr_1fr] gap-6 items-start">
              {/* Left card with image */}
              <Card className="bg-card border-sage/20 shadow-lg">
                <CardContent className="p-0">
                  <div className="w-full aspect-square rounded-t-lg overflow-hidden">
                    <img 
                      src={teachingPhoto1} 
                      alt="Madrij con el grupo Shobabim"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-foreground/80 leading-relaxed">
                      Soy madrij de séptimo grado en el grupo llamado Shobabim, un desafío importante ya que es 
                      un grupo complejo. Junto a otros siete compañeros trabajamos con el objetivo de transmitir 
                      valores y dejar una huella positiva en la vida de los chicos, especialmente en relación con 
                      los valores judíos y el desarrollo personal.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Center card with text */}
              <div className="flex flex-col gap-6">
                <div className="bg-card border border-sage/20 rounded-lg shadow-lg p-6">
                  <p className="text-sm text-foreground/90 leading-relaxed">
                 En el futuro espero poder seguir creciendo como madrij y acompañar a grupos de nenes más chicos. Me motiva mucho la idea de estar presente en sus primeros pasos dentro de la vida comunitaria, ser una referencia positiva y ayudarlos a descubrir valores, amistades y experiencias que los marquen. Siento que puedo aportar paciencia, creatividad y energía, y que esta etapa me permitirá seguir desarrollándome como persona y como líder, aprendiendo a adaptar cada actividad a las necesidades de los más pequeños.
                  </p>
                </div>
                <div className="bg-sage-dark rounded-lg shadow-lg p-6">
                  <p className="text-sm text-primary-foreground leading-relaxed">
                    La experiencia de ser madrij me ha permitido desarrollar habilidades de liderazgo, 
                    comunicación y empatía, mientras contribuyo a formar parte del crecimiento de las 
                    nuevas generaciones.
                  </p>
                </div>
              </div>

              {/* Right card with image */}
              <Card className="bg-card border-sage/20 shadow-lg">
                <CardContent className="p-0">
                  <div className="w-full aspect-square rounded-t-lg overflow-hidden">
                    <img 
                      src={teachingPhoto2} 
                      alt="Grupo de trabajo en enseñanza"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-foreground/80 leading-relaxed">
Este año me voy de campamento al Rancho de Popy, una experiencia que me entusiasma mucho. Será una oportunidad para aprender nuevos contenidos, vivir actividades que me ayuden a crecer como madrij y fortalecer valores que después podré transmitir a mis janijim durante el año que viene.                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeporteSection;
