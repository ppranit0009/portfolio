import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  { name: "APPSEC PRACTITIONER V2 (CAP)", org: "The SECOPS GROUP", year: "2024" },
  { name: "JUNIOR WEB APPLICATION PENETRATION TESTER", org: "Sturle Security Pvt. Ltd.", year: "2024" },
  { name: "BLUE TEAM PRACTITIONER (CBTP)", org: "The SECOPS GROUP", year: "2024" },
  { name: "NETWORK SECURITY PRACTITIONER (CNSP)", org: "The SECOPS GROUP", year: "2024" },
];

const CertificationsSection = () => {
  return (
    <section className="py-24 px-4 relative z-10" id="certs">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// certifications</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-12">
            Credentials
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 border border-foreground/10 rounded bg-noir-light p-4 hover:neon-border transition-all group"
            >
              <div className="mt-0.5 p-2 rounded bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Award className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h4 className="text-foreground text-sm font-bold leading-tight">{cert.name}</h4>
                <p className="text-muted-foreground text-xs mt-1">{cert.org} • {cert.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
