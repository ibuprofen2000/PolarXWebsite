import { type ReactNode } from "react";

interface Skill {
  name: string;
  color: string;
  icon: ReactNode;
}

const FiveMIcon = (
  <svg className="sk-img" viewBox="0 0 24 24">
    <rect width="24" height="24" rx="4" fill="#f57c00" />
    <text x="12" y="16.5" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">5M</text>
  </svg>
);

const img = (src: string, alt: string) => (
  <img className="sk-img" width={18} height={18} src={src} alt={alt} />
);

const ROW_LEFT: Skill[] = [
  { name: "Lua", color: "#00007c", icon: img("https://cdn.simpleicons.org/lua/00007C", "Lua") },
  { name: "FiveM", color: "#f57c00", icon: FiveMIcon },
  { name: "Discord.js", color: "#5865f2", icon: img("https://cdn.simpleicons.org/discord/5865F2", "Discord.js") },
  { name: "Node.js", color: "#339933", icon: img("https://cdn.simpleicons.org/nodedotjs/339933", "Node.js") },
  { name: "TypeScript", color: "#3178c6", icon: img("https://cdn.simpleicons.org/typescript/3178C6", "TypeScript") },
  { name: "Tailwind", color: "#06b6d4", icon: img("https://cdn.simpleicons.org/tailwindcss/06B6D4", "Tailwind") },
];

const ROW_RIGHT: Skill[] = [
  { name: "HTML 5", color: "#e34f26", icon: img("https://cdn.simpleicons.org/html5/E34F26", "HTML 5") },
  { name: "React", color: "#61dafb", icon: img("https://cdn.simpleicons.org/react/61DAFB", "React") },
  { name: "GitHub", color: "#ffffff", icon: img("https://cdn.simpleicons.org/github/FFFFFF", "GitHub") },
  { name: "JavaScript", color: "#f7df1e", icon: img("https://cdn.simpleicons.org/javascript/F7DF1E", "JavaScript") },
];

const SKILLS: Skill[] = [...ROW_LEFT, ...ROW_RIGHT];

export function Skills() {
  const count = SKILLS.length;
  return (
    <section className="section section--slim section--skills">
      <div className="container">
        <div className="card tech-orbit-card">
          <span className="eyebrow">Tech Stack</span>
          <h2 className="section-title section-title--center">
            Tools I <em className="serif-em">use.</em>
          </h2>
          <div className="tech-orbit">
            <div className="tech-orbit-core">
              <span className="tech-orbit-core-label">Tech<br />Stack</span>
            </div>
            <div className="orbit-spin">
              {SKILLS.map((skill, i) => (
                <div
                  className="orbit-item"
                  key={skill.name}
                  style={{ ["--a" as string]: `${(360 / count) * i}deg` }}
                >
                  <div
                    className="orbit-icon"
                    style={{ ["--c" as string]: skill.color }}
                    title={skill.name}
                  >
                    {skill.icon}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
