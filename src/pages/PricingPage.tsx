import { Pricing } from "../components/Pricing";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Pricing />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
