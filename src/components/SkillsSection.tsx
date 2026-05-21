import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "C", level: 75 },
      { name: "C++", level: 70 },
      { name: "HTML", level: 85 },
      { name: "CSS", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "React.js", level: 70 },
      { name: "Tailwind CSS", level: 75 },
      { name: "Linux", level: 85 },
    ],
  },
  {
    title: "Security Tools",
    skills: [
      { name: "Wireshark", level: 80 },
      { name: "Nmap", level: 85 },
      { name: "Kali Linux", level: 90 },
    ],
  },
  {
    title: "Cybersecurity Skills",
    skills: [
      { name: "Network Security", level: 85 },
      { name: "Penetration Testing", level: 80 },
      { name: "Vulnerability Assessment", level: 85 },
      { name: "Multi-Threading", level: 75 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section className="py-24 px-4 relative z-10" id="skills">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// skill_set</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-12">
            Arsenal
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="border border-foreground/10 rounded bg-noir-light p-6 neon-border"
            >
              <h4 className="text-accent text-sm font-bold mb-4 tracking-wider uppercase">
                {`> ${cat.title}`}
              </h4>
              <div className="space-y-3">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-noir-lighter rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
