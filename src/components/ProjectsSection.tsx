import { motion } from "framer-motion";
import { ExternalLink, Github, Shield, Bug, Wifi, Lock, Server, Code } from "lucide-react";

const projects = [
  {
    title: "Cyber-Sentinel Network Scanner",
    description: "Built a network security scanner using Python with multi-threaded architecture, ARP scanning, MAC address lookup, and fast port scans. Features intelligent vulnerability assessment with automated risk scoring (0-100), service detection, and actionable security recommendations.",
    tags: ["Python", "Multi-Threading", "Web Dashboard", "ARP Scanning"],
    icon: Shield,
    status: "COMPLETED",
  },
  {
    title: "DeekFake Firewall",
    description: "A personal security guard that patrols the network 24/7, discovering devices and identifying them. Acts as a health inspector for the network, testing ports, providing security scores (0-100), and flagging dangerous services with a beautiful command center.",
    tags: ["Network Security", "Device Discovery", "Risk Assessment"],
    icon: Server,
    status: "ACTIVE",
  },
  {
    title: "Hotel Mutton Wada Platform",
    description: "Restaurant management platform with network monitoring capabilities. Features network watchdog functionality that constantly patrols WiFi, spotting devices and checking credentials with comprehensive security health monitoring.",
    tags: ["Restaurant Management", "Network Security", "Device Monitoring"],
    icon: Wifi,
    status: "DEVELOPMENT",
  },
];

const ProjectsSection = () => {
  return (
    <section className="py-24 px-4 relative z-10" id="projects">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// projects</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-12">
            Exploits & Tools
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group border border-foreground/10 rounded bg-noir-light p-5 hover:neon-border transition-all duration-300 hover:bg-noir-lighter cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <project.icon className="w-5 h-5 text-primary" />
                <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                  {project.status}
                </span>
              </div>
              <h4 className="text-foreground font-bold text-sm mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h4>
              <p className="text-muted-foreground text-xs leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 text-muted-foreground">
                <Github className="w-4 h-4 hover:text-primary cursor-pointer transition-colors" />
                <ExternalLink className="w-4 h-4 hover:text-accent cursor-pointer transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
