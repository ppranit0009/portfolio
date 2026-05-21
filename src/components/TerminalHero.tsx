import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const lines = [
  { prefix: "root@kali:~#", text: " whoami", delay: 0 },
  { prefix: "", text: "Pranit Magan Patil — Aspiring Cybersecurity Professional", delay: 1200 },
  { prefix: "root@kali:~#", text: " cat /etc/education.txt", delay: 2400 },
  { prefix: "", text: "B.C.A. Student at R.C. Patel Educational Trust's Institute", delay: 3600 },
  { prefix: "root@kali:~#", text: " ls -la /projects/", delay: 4800 },
  { prefix: "", text: "Cyber-Sentinel Network Scanner | DeekFake Firewall", delay: 6000 },
];

const TerminalHero = () => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timers = lines.map((_, i) =>
      setTimeout(() => setVisibleLines(i + 1), lines[i].delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl"
      >
        {/* Terminal Window */}
        <div className="rounded border border-foreground/20 neon-border overflow-hidden">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-2 bg-noir-lighter border-b border-foreground/10">
            <span className="w-3 h-3 rounded-full bg-destructive" />
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(45, 90%, 50%)" }} />
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="ml-3 text-muted-foreground text-xs">root@kali — bash</span>
          </div>

          {/* Terminal body */}
          <div className="bg-background p-6 font-mono text-sm md:text-base space-y-1 min-h-[280px]">
            {lines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-wrap"
              >
                {line.prefix && (
                  <span className="text-primary font-bold mr-1">{line.prefix}</span>
                )}
                <span className={line.prefix ? "text-foreground" : "text-muted-foreground"}>
                  {line.text}
                </span>
              </motion.div>
            ))}
            {visibleLines < lines.length && (
              <span className="inline-block w-2.5 h-5 bg-primary cursor-blink" />
            )}
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: visibleLines >= lines.length ? 1 : 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 text-muted-foreground text-sm tracking-widest uppercase"
        >
          [ scroll down to explore ]
        </motion.p>
      </motion.div>
    </section>
  );
};

export default TerminalHero;
