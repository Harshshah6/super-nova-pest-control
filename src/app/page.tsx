import About from "@/components/(main)/About";
import ContactForm from "@/components/(main)/Contactform";
import FAQ from "@/components/(main)/Faq";
import Footer from "@/components/(main)/Footer";
import Header from "@/components/(main)/Header";
import Hero from "@/components/(main)/Hero";
import Services from "@/components/(main)/Services";
import Testimonials from "@/components/(main)/Testimonials";
import WhatsAppFloat from "@/components/(main)/Whatsappfloat";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
