import { StudentsShowcase } from "../components/StudentsShowcase";
import { Testimonials } from "../components/Testimonials";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export default function StudentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <StudentsShowcase />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
