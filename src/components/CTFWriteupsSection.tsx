import { motion } from "framer-motion";
import { FileText, Calendar, Tag, ArrowRight, Clock } from "lucide-react";
import { useState } from "react";

const writeups = [
  {
    title: "Bypassing WAF to Achieve RCE on a Fortune 500",
    date: "2024-03-15",
    readTime: "12 min",
    tags: ["WAF Bypass", "RCE", "Web App"],
    excerpt: "How I chained multiple low-severity bugs — an SSRF, a path traversal, and a deserialization flaw — to achieve remote code execution on a production server behind Cloudflare.",
    difficulty: "Hard",
    ctf: false,
  },
  {
    title: "HackTheBox — Cerberus Machine Writeup",
    date: "2024-02-20",
    readTime: "8 min",
    tags: ["HTB", "Active Directory", "Kerberos"],
    excerpt: "Full walkthrough of the Cerberus machine covering Kerberoasting, AS-REP roasting, DCSync attack, and lateral movement through a multi-domain Active Directory environment.",
    difficulty: "Medium",
    ctf: true,
  },
  {
    title: "Zero-Day in Popular WordPress Plugin (CVE-2024-XXXX)",
    date: "2024-01-10",
    readTime: "15 min",
    tags: ["0-day", "WordPress", "SQLi"],
    excerpt: "Discovered and responsibly disclosed a blind SQL injection vulnerability affecting 500k+ installations. Complete analysis of the vulnerable code path and exploitation chain.",
    difficulty: "Hard",
    ctf: false,
  },
  {
    title: "CTFtime — picoCTF 2024 Crypto Challenges",
    date: "2024-01-05",
    readTime: "10 min",
    tags: ["CTF", "Cryptography", "RSA"],
    excerpt: "Solutions for the cryptography challenge set including a custom RSA padding oracle, elliptic curve discrete log, and a hash length extension attack.",
    difficulty: "Medium",
    ctf: true,
  },
  {
    title: "Red Team Op: Compromising an Enterprise Network",
    date: "2023-11-20",
    readTime: "20 min",
    tags: ["Red Team", "Phishing", "Lateral Movement"],
    excerpt: "A case study from a real engagement — initial access via spear-phishing, pivoting through segmented networks, and achieving domain admin in under 48 hours.",
    difficulty: "Hard",
    ctf: false,
  },
  {
    title: "TryHackMe — Buffer Overflow Prep",
    date: "2023-10-15",
    readTime: "6 min",
    tags: ["THM", "Buffer Overflow", "Binary Exploitation"],
    excerpt: "Step-by-step guide to stack-based buffer overflows for OSCP prep, covering fuzzing, finding offsets, bad characters, and generating shellcode with msfvenom.",
    difficulty: "Easy",
    ctf: true,
  },
];

const difficultyColor: Record<string, string> = {
  Easy: "text-primary border-primary/20 bg-primary/10",
  Medium: "text-yellow-400 border-yellow-400/20 bg-yellow-400/10",
  Hard: "text-destructive border-destructive/20 bg-destructive/10",
};

const CTFWriteupsSection = () => {
  const [filter, setFilter] = useState<"all" | "ctf" | "research">("all");

  const filtered = writeups.filter((w) => {
    if (filter === "ctf") return w.ctf;
    if (filter === "research") return !w.ctf;
    return true;
  });

  return (
    <section className="py-24 px-4 relative z-10" id="writeups">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// writeups</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-4">
            CTF & Research
          </h3>
          <p className="text-muted-foreground text-sm mb-8">
            Detailed breakdowns of CTF challenges, bug bounty findings, and security research.
          </p>

          {/* Filters */}
          <div className="flex gap-2 mb-10">
            {(["all", "ctf", "research"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded text-xs uppercase tracking-wider border transition-all ${
                  filter === f
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-noir-light text-muted-foreground border-foreground/10 hover:border-primary/30"
                }`}
              >
                {f === "all" ? "All" : f === "ctf" ? "CTF" : "Research"}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="space-y-4">
          {filtered.map((writeup, i) => (
            <motion.article
              key={writeup.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group border border-foreground/10 rounded bg-noir-light p-5 hover:neon-border transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <h4 className="text-foreground text-sm font-bold group-hover:text-primary transition-colors leading-tight">
                    {writeup.title}
                  </h4>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 mt-0.5" />
              </div>

              <p className="text-muted-foreground text-xs leading-relaxed mb-4 ml-7">
                {writeup.excerpt}
              </p>

              <div className="flex items-center gap-3 flex-wrap ml-7">
                <span className={`text-[10px] px-2 py-0.5 rounded border ${difficultyColor[writeup.difficulty]}`}>
                  {writeup.difficulty}
                </span>
                {writeup.tags.map((tag) => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Tag className="w-2.5 h-2.5" />{tag}
                  </span>
                ))}
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground ml-auto">
                  <Calendar className="w-2.5 h-2.5" />{writeup.date}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Clock className="w-2.5 h-2.5" />{writeup.readTime}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTFWriteupsSection;
