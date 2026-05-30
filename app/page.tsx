import Navbar from "@/components/Navbar";
import hero from "../public/herobanner/hero2.png";
import HeroContent from "@/components/HeroContent";

export default function Home() {
  return (
    <div
      className="relative min-h-screen text-white"
      style={{
        backgroundImage: `url(${hero.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark gradient overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/10" />

      {/* Content wrapper above overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navbar */}
        <Navbar />

        {/* Hero Content */}
       <HeroContent />
      </div>
    </div>
  );
}

