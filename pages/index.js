import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import HeroSection from "@/screens/HeroSection";
import WhySection from "@/screens/WhySection";
import RewardSection from "@/screens/RewardSection";
import FAQSection from "@/screens/FAQSection";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className="main min-h-screen font-[inter] bg-white text-black">
      <HeroSection />
      <WhySection />
      <RewardSection />
      <FAQSection />
    </div>
  );
}
