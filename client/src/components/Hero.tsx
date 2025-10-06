import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/logo_1759751177648.png";
import biscuitsPath from "@assets/biscuits_1759751459353.jpeg";
import varkeyPath from "@assets/varkey_1759751459354.jpeg";

export default function Hero() {
  const whatsappNumber = "+919442543273";
  const whatsappUrl = `http://wa.me/${whatsappNumber}`;

  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Images with HDR-Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid grid-cols-2 opacity-70">
          <img
            src={biscuitsPath}
            alt="Delicious biscuits"
            className="w-full h-full object-cover"
            style={{
              filter: 'contrast(1.2) saturate(1.3) brightness(0.9)',
            }}
          />
          <img
            src={varkeyPath}
            alt="Fresh varkey"
            className="w-full h-full object-cover"
            style={{
              filter: 'contrast(1.2) saturate(1.3) brightness(0.9)',
            }}
          />
        </div>
        {/* Multi-layer gradient for depth and HDR effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(30_45%_15%_/0.6)] via-[hsl(30_40%_18%_/0.4)] to-[hsl(30_45%_15%_/0.65)]" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-[hsl(30_35%_20%_/0.2)] to-[hsl(30_50%_10%_/0.4)]" 
             style={{
               background: 'radial-gradient(ellipse at center, transparent 0%, rgba(40, 30, 20, 0.2) 50%, rgba(30, 20, 10, 0.4) 100%)'
             }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-20 text-center max-w-4xl mx-auto">
        {/* Logo with Animation */}
        <div className="mb-8 md:mb-12 animate-fade-in-down">
          <img
            src={logoPath}
            alt="New B.S Bakery Logo"
            className="h-32 md:h-40 lg:h-52 w-32 md:w-40 lg:w-52 rounded-full drop-shadow-2xl mix-blend-normal animate-gentle-float object-cover"
            data-testid="img-logo"
          />
        </div>

        {/* Title */}
        <h1
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(45_100%_96%)] mb-4 md:mb-6 drop-shadow-lg animate-fade-in tracking-wide"
          style={{ 
            textShadow: '0 4px 16px rgba(0,0,0,0.5), 0 0 50px rgba(255,200,100,0.25), 0 2px 4px rgba(0,0,0,0.8)',
            letterSpacing: '0.02em'
          }}
          data-testid="text-title"
        >
          The Ooty Varkey Factory
        </h1>

        {/* Tagline */}
        <p
          className="text-xl md:text-2xl lg:text-3xl text-[hsl(35_95%_85%)] mb-8 md:mb-12 font-semibold drop-shadow-md animate-fade-in"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
          data-testid="text-tagline"
        >
          Authentic Ooty Varkey & Fresh Baked Goods
        </p>

        {/* Subtitle */}
        <p
          className="text-base md:text-lg text-[hsl(40_80%_92%)] mb-12 md:mb-16 max-w-2xl drop-shadow-md animate-fade-in font-medium"
          style={{ textShadow: '0 2px 6px rgba(0,0,0,0.3)' }}
          data-testid="text-subtitle"
        >
          Experience the traditional taste of Ooty with our handcrafted varkey and artisanal bakery products, 
          made fresh daily with time-honored recipes.
        </p>

        {/* WhatsApp CTA Button - WhatsApp Green */}
        <Button
          onClick={handleWhatsAppClick}
          className="bg-[#25D366] hover:bg-[#20BA5A] text-white px-12 py-8 text-xl md:text-2xl rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 gap-3 animate-fade-in-up border-0"
          data-testid="button-whatsapp"
        >
          <MessageCircle className="w-7 h-7 md:w-8 md:h-8" />
          WhatsApp Us
        </Button>

        {/* Trust Element */}
        <p
          className="mt-12 md:mt-16 text-sm md:text-base text-[hsl(35_70%_88%)] font-medium drop-shadow-sm animate-fade-in"
          style={{ textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
          data-testid="text-trust"
        >
          Family Recipe • Authentic Ooty Tradition
        </p>
      </div>
    </div>
  );
}
