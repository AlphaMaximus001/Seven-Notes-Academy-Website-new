import { BookingForm } from "../components/BookingForm";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <BookingForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
