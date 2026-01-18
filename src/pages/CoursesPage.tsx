import { Courses } from "../components/Courses";
import { ClassOptions } from "../components/ClassOptions";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WhatsAppButton } from "../components/WhatsAppButton";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Courses />
        <ClassOptions />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
