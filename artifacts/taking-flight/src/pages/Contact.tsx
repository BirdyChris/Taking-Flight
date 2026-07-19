import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeIn } from "@/components/FadeIn";
import { MapPin, Mail, Clock } from "lucide-react";
import largeLogo from "@assets/TF_Website_Large_Logo_1778033942979.png";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mlgqbova";

export default function Contact() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "", _honeypot: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form._honeypot) return;
    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          message: form.message,
        }),
      });
      console.log("Formspree response status:", res.status, "ok:", res.ok);
      if (res.ok) {
        setStatus("success");
        setForm({ firstName: "", lastName: "", email: "", message: "", _honeypot: "" });
      } else {
        const body = await res.text();
        console.log("Formspree error body:", body);
        setStatus("error");
      }
    } catch (err) {
      console.error("Formspree fetch error:", err);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 lg:pt-48 pb-16 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={largeLogo}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/65 to-background" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <p className="text-primary font-mono font-medium tracking-[0.15em] uppercase text-xs mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-6xl lg:text-8xl font-medium text-foreground tracking-tight">
              Contact
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07] mix-blend-screen pointer-events-none select-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Left: contact info */}
            <FadeIn>
              <h2 className="font-display text-3xl lg:text-4xl font-medium text-foreground mb-6">
                Get in Touch
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-12 max-w-sm">
                Please fill out the form to request a quote for a project, inquire about a collaboration, or simply say hello.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <MapPin size={15} className="text-primary" />
                  </span>
                  <span className="text-foreground/80 pt-1">Lennox Head NSW 2478 Australia</span>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Mail size={15} className="text-primary" />
                  </span>
                  <span className="text-foreground/80 pt-1">Use the form to get in touch</span>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Clock size={15} className="text-primary" />
                  </span>
                  <div className="text-foreground/80 space-y-1 pt-1">
                    <p>Mon–Fri: 9:00 am – 5:00 pm</p>
                    <p>Saturday: Closed</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right: form */}
            <FadeIn delay={0.15}>
              <h2 className="font-display text-3xl lg:text-4xl font-medium text-foreground mb-8">
                Message Us
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot — hidden from humans, traps bots */}
                <input name="_honeypot" value={form._honeypot} onChange={handleChange} style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-colors"
                  />
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-colors"
                  />
                </div>

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your Email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-colors"
                />

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={7}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition-colors resize-none"
                />

                <button
                  type="submit"
                  disabled={status === "submitting" || status === "success"}
                  className="px-10 py-4 rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-[0_0_30px_rgba(255,191,0,0.25)] disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                >
                  {status === "submitting" ? "Sending…" : "Submit"}
                </button>

                {status === "success" && (
                  <p className="text-sm font-medium text-green-400 mt-2">
                    ✓ Message sent — we'll be in touch soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-red-400 mt-2">
                    Something went wrong. Please try again or reach out to us directly via LinkedIn.
                  </p>
                )}
              </form>
            </FadeIn>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
