import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/ppranit0009" },
  { icon: Twitter, label: "Twitter / X", href: "https://x.com/ppranit0009" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/pranit-patil-3323ab390" },
  { icon: Mail, label: "Email", href: "mailto:ppranito009@gmail.com" },
];

const ContactSection = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="py-24 px-4 relative z-10" id="contact">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// contact</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-4">
            Get In Touch
          </h3>
          <p className="text-muted-foreground text-sm mb-10">
            Interested in cybersecurity projects? Need network security assessment? Want to collaborate on security tools? Let's connect!
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 mb-12">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="your_handle"
                required
                className="bg-noir-light border border-foreground/10 rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              <input
                type="email"
                placeholder="your@email.sec"
                required
                className="bg-noir-light border border-foreground/10 rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <textarea
              placeholder="// describe your mission..."
              rows={5}
              required
              className="w-full bg-noir-light border border-foreground/10 rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded text-sm font-bold hover:bg-primary/90 transition-colors pulse-glow"
            >
              <Send className="w-4 h-4" />
              {sent ? "Message Sent ✓" : "Send Transmission"}
            </button>
          </form>

          {/* Socials */}
          <div className="flex items-center gap-8 justify-center border-t border-foreground/10 pt-8">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                title={s.label}
              >
                <s.icon className="w-5 h-5" />
                <span className="text-xs hidden sm:inline group-hover:text-primary">{s.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
