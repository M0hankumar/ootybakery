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
      {/* Background Images with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid grid-cols-2 opacity-60">
          <img
            src={biscuitsPath}
            alt="Delicious biscuits"
            className="w-full h-full object-cover"
          />
          <img
            src={varkeyPath}
            alt="Fresh varkey"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Lighter overlay for better product visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(30_40%_20%_/0.5)] via-[hsl(30_40%_20%_/0.4)] to-[hsl(30_40%_20%_/0.5)]" />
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
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[hsl(45_100%_95%)] mb-4 md:mb-6 drop-shadow-lg animate-fade-in"
          style={{ textShadow: '0 4px 12px rgba(0,0,0,0.4), 0 0 40px rgba(255,200,100,0.3)' }}
          data-testid="text-title"
        >
          Ooty Bakery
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
