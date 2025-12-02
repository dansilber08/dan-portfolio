import { Card, CardContent } from "@/components/ui/card";
import childhoodPhoto from "@/assets/childhood-photo.jpg";

const ExperienciaSection = () => {
  return (
    <section id="experiencia" className="min-h-screen py-20 relative overflow-hidden bg-[#D8E0D3]">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-16 text-charcoal">Experiencia</h2>

        <div className="max-w-6xl mx-auto">
          <Card className="bg-[#D8E0D3] border-none shadow-lg">
            <CardContent className="p-12">
              <div className="grid md:grid-cols-[1fr_auto_1fr] gap-12 items-start">
                {/* Left Column - ORT */}
                <div className="text-left">
                  <p className="text-charcoal leading-relaxed">
                    Tuve la oportunidad de realizar mis estudios secundarios completos en la Escuela Técnica ORT. 
                    Actualmente curso la especialidad en TIC, donde participé en tres proyectos académicos que me 
                    permitieron familiarizarme con el mundo de la tecnología y la programación. Gracias a estas 
                    experiencias pude desarrollar habilidades técnicas, trabajar en equipo y confirmar mi interés 
                    en continuar formándome en este campo.
                  </p>
                </div>

                {/* Center - Image */}
                <div className="flex items-center justify-center">
                  <div className="w-64 h-80 rounded-3xl overflow-hidden">
                    <img 
                      src={childhoodPhoto} 
                      alt="Dan en la infancia" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Column - Arlene Fern */}
                <div className="text-left">
                  <p className="text-charcoal leading-relaxed">
                    Durante mi infancia asistí a la Escuela Arlene Fern, donde cursé desde los 18 meses hasta 
                    séptimo grado. Fue allí donde comencé a desarrollar mis habilidades cognitivas y sociales, 
                    y donde también me tocó atravesar el desafío de la pandemia, lo que implicó adaptarme a nuevas 
                    formas de aprendizaje y fortalecer mi capacidad de resiliencia. Fortalezas que mantengo hasta 
                    el día de hoy y me hacen mejor persona.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ExperienciaSection;
