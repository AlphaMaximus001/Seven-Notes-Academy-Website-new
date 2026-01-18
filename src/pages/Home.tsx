import { Hero } from "../components/Hero";
import { ParentsBenefits } from "../components/ParentsBenefits";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ParentsBenefits />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}