import { FAQ } from "../components/FAQ";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
