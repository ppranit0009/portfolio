import { motion } from "framer-motion";
import { Shield, Terminal, Bug, Lock } from "lucide-react";

const stats = [
  { icon: Shield, label: "Security Certifications", value: "4" },
  { icon: Bug, label: "Projects Built", value: "3+" },
  { icon: Terminal, label: "Technical Skills", value: "10+" },
  { icon: Lock, label: "Security Tools", value: "3" },
];

const AboutSection = () => {
  return (
    <section className="py-24 px-4 relative z-10" id="about">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// about_me</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-8">
            Who Am I?
          </h3>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
              <p>
                I'm <span className="text-primary font-bold">Pranit Magan Patil</span> — an aspiring cybersecurity professional 
                currently pursuing my Bachelor's in Computer Applications at R.C. Patel Educational Trust's Institute of Management 
                Research and Development, Shirpur. I'm passionate about network security and ethical hacking.
              </p>
              <p>
                I specialize in <span className="text-accent">network security scanning</span>, vulnerability assessment, and building 
                security tools. My flagship project, the Cyber-Sentinel Network Scanner, demonstrates my expertise in Python, 
                multi-threading, and creating intelligent security assessment systems.
              </p>
              <p>
                I hold multiple cybersecurity certifications including APPSEC Practitioner, Junior Web Application Penetration Tester, 
                Blue Team Practitioner, and Network Security Practitioner. I'm proficient in tools like Wireshark, Nmap, and Kali Linux.
              </p>
              <p className="text-primary/70 border-l-2 border-primary/30 pl-4 italic">
                "Building secure systems starts with understanding how to break them."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border border-foreground/10 rounded bg-noir-light p-4 text-center neon-border hover:bg-noir-lighter transition-colors"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground neon-glow">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
