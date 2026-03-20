import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Mail, MapPin, Instagram } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Contact = () => {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>

        <div className="relative container text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-saffron mb-3">
            Reach Out
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-foreground tracking-wide">
            Contact <span className="text-gradient-saffron">Us</span>
          </h1>
        </div>
      </section>

      {/* Contact Info Only */}
      <section className="py-20 bg-background">
        <div className="container max-w-2xl">
          <ScrollReveal direction="up">
            <div className="text-center">
              <h2 className="font-display text-xl text-foreground tracking-wide mb-6">
                Get in Touch
              </h2>

              <div className="space-y-4 flex flex-col items-center">
                <a
                  href="mailto:mharorajasthan@vitbhopal.ac.in"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-saffron transition-colors"
                >
                  <div className="p-2 rounded-sm bg-muted border border-border">
                    <Mail size={16} className="text-saffron" />
                  </div>
                  mharorajasthan@vitbhopal.ac.in
                </a>

                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="p-2 rounded-sm bg-muted border border-border">
                    <MapPin size={16} className="text-saffron" />
                  </div>
                  VIT Bhopal University, Madhya Pradesh
                </div>

                <a
                  href="#"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-saffron transition-colors"
                >
                  <div className="p-2 rounded-sm bg-muted border border-border">
                    <Instagram size={16} className="text-saffron" />
                  </div>
                  @mharorajasthan_vitb
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;