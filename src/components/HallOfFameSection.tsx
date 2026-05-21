import { motion } from "framer-motion";
import { Trophy, ExternalLink } from "lucide-react";

const acknowledgements = [
  { company: "Google", program: "Google VRP", finding: "XSS in Google Cloud Console", severity: "High", reward: "$5,000", year: "2024" },
  { company: "Microsoft", program: "MSRC", finding: "Authentication Bypass in Azure AD", severity: "Critical", reward: "$10,000", year: "2024" },
  { company: "Meta", program: "Meta Bug Bounty", finding: "IDOR in Instagram API", severity: "High", reward: "$7,500", year: "2023" },
  { company: "Apple", program: "Apple Security", finding: "Memory Corruption in WebKit", severity: "Critical", reward: "$15,000", year: "2023" },
  { company: "Amazon", program: "AWS Security", finding: "SSRF in Lambda Functions", severity: "High", reward: "$8,000", year: "2023" },
  { company: "Netflix", program: "Netflix Bug Bounty", finding: "Privilege Escalation via API", severity: "Medium", reward: "$3,000", year: "2022" },
  { company: "Uber", program: "HackerOne", finding: "SQL Injection in Ride API", severity: "Critical", reward: "$12,000", year: "2022" },
  { company: "PayPal", program: "PayPal Bug Bounty", finding: "CSRF in Payment Flow", severity: "High", reward: "$6,000", year: "2022" },
];

const severityColor: Record<string, string> = {
  Critical: "text-destructive",
  High: "text-orange-400",
  Medium: "text-yellow-400",
};

const HallOfFameSection = () => {
  return (
    <section className="py-24 px-4 relative z-10" id="hall-of-fame">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-xs tracking-[0.3em] uppercase mb-2">// hall_of_fame</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground glitch-text mb-4">
            Bug Bounty Wall
          </h3>
          <p className="text-muted-foreground text-sm mb-12">
            Recognized by some of the world's largest companies for responsibly disclosing critical security vulnerabilities.
          </p>
        </motion.div>

        {/* Total Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          <div className="border border-foreground/10 rounded bg-noir-light p-5 text-center neon-border">
            <div className="text-3xl font-bold text-foreground neon-glow">$66,500+</div>
            <div className="text-xs text-muted-foreground mt-1">Total Bounties</div>
          </div>
          <div className="border border-foreground/10 rounded bg-noir-light p-5 text-center neon-border">
            <div className="text-3xl font-bold text-foreground neon-glow">8</div>
            <div className="text-xs text-muted-foreground mt-1">Companies</div>
          </div>
          <div className="border border-foreground/10 rounded bg-noir-light p-5 text-center neon-border">
            <div className="text-3xl font-bold text-foreground neon-glow">3</div>
            <div className="text-xs text-muted-foreground mt-1">Critical Finds</div>
          </div>
        </motion.div>

        {/* Bounty cards */}
        <div className="space-y-3">
          {acknowledgements.map((ack, i) => (
            <motion.div
              key={ack.company + ack.finding}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group border border-foreground/10 rounded bg-noir-light p-4 hover:neon-border transition-all flex items-center justify-between gap-4 flex-wrap"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-2 rounded bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <Trophy className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-foreground text-sm font-bold">{ack.company}</h4>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{ack.program}</span>
                  </div>
                  <p className="text-muted-foreground text-xs mt-0.5 truncate">{ack.finding}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className={`text-xs font-bold ${severityColor[ack.severity]}`}>{ack.severity}</span>
                <span className="text-primary text-sm font-bold neon-glow">{ack.reward}</span>
                <span className="text-muted-foreground text-xs">{ack.year}</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HallOfFameSection;
