import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { skills } from "@/data/profile";
import type { IconType } from "react-icons";
import {
  SiConvex,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGithub,
  SiGithubactions,
  SiGooglegemini,
  SiJavascript,
  SiJsonwebtokens,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiShadcnui,
  SiSocketdotio,
  SiSqlalchemy,
  SiTailwindcss,
  SiTypescript,
  SiWebrtc,
} from "react-icons/si";
import {
  FaAws,
  FaBrain,
  FaCubes,
  FaDatabase,
  FaGaugeHigh,
  FaListCheck,
  FaMicrochip,
  FaMobileScreen,
  FaNetworkWired,
  FaVideo,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { TbApi, TbBinaryTree2, TbDatabaseSearch } from "react-icons/tb";

type SkillMeta = {
  icon: IconType;
  colorClass: string;
};

const skillIcons: Record<string, SkillMeta> = {
  // Languages & CS
  "C++": { icon: SiCplusplus, colorClass: "text-[#00599C]" },
  Python: { icon: SiPython, colorClass: "text-[#3776AB]" },
  JavaScript: { icon: SiJavascript, colorClass: "text-[#F7DF1E]" },
  TypeScript: { icon: SiTypescript, colorClass: "text-[#3178C6]" },
  SQL: { icon: FaDatabase, colorClass: "text-[#60A5FA]" },
  DSA: { icon: TbBinaryTree2, colorClass: "text-[#22D3EE]" },
  OOP: { icon: FaCubes, colorClass: "text-[#A78BFA]" },
  DBMS: { icon: FaDatabase, colorClass: "text-[#34D399]" },
  OS: { icon: FaMicrochip, colorClass: "text-[#F59E0B]" },
  CN: { icon: FaNetworkWired, colorClass: "text-[#38BDF8]" },

  // Frontend
  "React.js": { icon: SiReact, colorClass: "text-[#61DAFB]" },
  "Next.js": { icon: SiNextdotjs, colorClass: "text-foreground" },
  "Tailwind CSS": { icon: SiTailwindcss, colorClass: "text-[#06B6D4]" },
  "Shadcn UI": { icon: SiShadcnui, colorClass: "text-foreground" },
  "Responsive Design": { icon: FaMobileScreen, colorClass: "text-[#38BDF8]" },

  // Backend
  "Node.js": { icon: SiNodedotjs, colorClass: "text-[#5FA04E]" },
  "Express.js": { icon: SiExpress, colorClass: "text-foreground" },
  Django: { icon: SiDjango, colorClass: "text-[#44B78B]" },
  FastAPI: { icon: SiFastapi, colorClass: "text-[#009688]" },
  "REST APIs": { icon: TbApi, colorClass: "text-[#60A5FA]" },
  "JWT Authentication": { icon: SiJsonwebtokens, colorClass: "text-[#D63AFF]" },
  WebSockets: { icon: SiSocketdotio, colorClass: "text-foreground" },

  // Databases
  PostgreSQL: { icon: SiPostgresql, colorClass: "text-[#4169E1]" },
  MongoDB: { icon: SiMongodb, colorClass: "text-[#47A248]" },
  MySQL: { icon: SiMysql, colorClass: "text-[#4479A1]" },
  Prisma: { icon: SiPrisma, colorClass: "text-foreground" },
  SQLAlchemy: { icon: SiSqlalchemy, colorClass: "text-[#D71F00]" },
  ChromaDB: { icon: TbDatabaseSearch, colorClass: "text-[#F97316]" },
  "Query Optimization": { icon: FaGaugeHigh, colorClass: "text-[#22D3EE]" },

  // AI / GenAI
  "Gemini API": { icon: SiGooglegemini, colorClass: "text-[#8E75B2]" },
  LangChain: { icon: SiLangchain, colorClass: "text-[#10B981]" },
  LangGraph: { icon: SiLanggraph, colorClass: "text-[#22D3EE]" },
  RAG: { icon: TbDatabaseSearch, colorClass: "text-[#60A5FA]" },
  "LLM Integration": { icon: FaBrain, colorClass: "text-[#C084FC]" },
  "Prompt Engineering": {
    icon: FaWandMagicSparkles,
    colorClass: "text-[#FBBF24]",
  },

  // Tools & DevOps
  GitHub: { icon: SiGithub, colorClass: "text-foreground" },
  "AWS (EC2)": { icon: FaAws, colorClass: "text-[#FF9900]" },
  Docker: { icon: SiDocker, colorClass: "text-[#2496ED]" },
  "CI/CD": { icon: SiGithubactions, colorClass: "text-[#2088FF]" },
  Redis: { icon: SiRedis, colorClass: "text-[#FF4438]" },
  BullMQ: { icon: FaListCheck, colorClass: "text-[#F87171]" },
  WebRTC: { icon: SiWebrtc, colorClass: "text-foreground" },
  "Stream SDK": { icon: FaVideo, colorClass: "text-[#005FFF]" },
  Convex: { icon: SiConvex, colorClass: "text-[#F3B01C]" },
};

const skillGroups = [
  { title: "Languages & CS", items: skills.languagesAndCs },
  { title: "Frontend", items: skills.frontend },
  { title: "Backend", items: skills.backend },
  { title: "Databases", items: skills.databases },
  { title: "AI / GenAI", items: skills.aiAndGenAi },
  { title: "Tools & DevOps", items: skills.toolsAndDevOps },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical toolkit"
      description="Hover over any logo to view the skill name."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <Card key={group.title} allowOverflow className="p-6 hover:z-10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <span className="text-xs uppercase tracking-wide text-muted">
                {group.items.length} skills
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {group.items.map((item) => {
                const meta = skillIcons[item] ?? {
                  icon: FaCubes,
                  colorClass: "text-accent",
                };
                const Icon = meta.icon;
                return (
                  <div
                    key={item}
                    tabIndex={0}
                    role="img"
                    aria-label={item}
                    title={item}
                    className="group relative flex h-12 w-12 cursor-default items-center justify-center rounded-xl border border-border/70 bg-surface/80 transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-surface hover:shadow-md hover:shadow-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Icon
                      className={`h-6 w-6 transition-transform duration-200 group-hover:scale-110 ${meta.colorClass}`}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground opacity-0 shadow-lg transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
