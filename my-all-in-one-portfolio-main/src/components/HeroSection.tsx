import profilePhoto from "@/assets/profile-photo.png";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20 bg-[#B8CEC0]">
      {/* Organic background shapes */}
      <div className="absolute inset-0 z-0">
        {/* Large cream/beige organic shape from top right */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <path
            d="M600,0 L1200,0 L1200,500 Q1100,450 1000,500 Q900,550 800,520 Q700,490 600,540 Q500,590 450,520 Q400,450 380,350 Q360,250 420,180 Q480,110 560,60 Q580,40 600,0 Z"
            fill="#E8E5D8"
            opacity="1"
          />
        </svg>
        
        {/* Dark green organic shape bottom left */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <path
            d="M0,300 Q100,250 200,300 Q300,350 350,400 Q400,450 380,550 Q360,650 280,720 Q200,790 100,750 Q50,730 20,680 Q-10,630 0,550 Q10,470 50,400 Q90,330 0,300 Z"
            fill="#6B8A78"
            opacity="1"
          />
        </svg>
        
        {/* Medium sage shape in middle-bottom */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <path
            d="M200,500 Q400,450 600,520 Q800,590 900,650 Q1000,710 1100,680 L1200,800 L0,800 Q50,700 100,650 Q150,600 200,500 Z"
            fill="#8FA89A"
            opacity="1"
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-charcoal">
              Hola, soy Dan
            </h1>
            <div className="text-base text-charcoal leading-relaxed">
              <p>
                Me llamo Dan Silberstein, tengo 17 años y actualmente estudio en la Escuela Técnica ORT, 
                dentro de la especialidad TIC. A lo largo de mi formación participé como programador en tres 
                proyectos académicos, experiencia que me permitió fortalecer mis habilidades técnicas y trabajar en 
                equipos. Además, me desempeño como educador no formal y arquero en la Sociedad Hebraica Argentina, 
                el club en el que crecí y soy socio actualmente.
              </p>
            </div>
          </div>

          {/* Profile photo with organic shape */}
          <div className="relative flex justify-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              {/* Profile photo */}
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-[8px] border-charcoal shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Dan Silberstein"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
