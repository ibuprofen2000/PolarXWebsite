import type { LanyardData } from "@/hooks/useLanyard";

const STATUS_COLORS: Record<string, string> = {
  online: "#57f287",
  idle: "#faa61a",
  dnd: "#ed4245",
  offline: "#747f8d",
};
const STATUS_LABELS: Record<string, string> = {
  online: "Online",
  idle: "Idle",
  dnd: "Do Not Disturb",
  offline: "Offline",
};

export function DiscordStatus({ data }: { data: LanyardData | null }) {
  const user = data?.discord_user;
  const status = data?.discord_status || "offline";
  const color = STATUS_COLORS[status] || "#747f8d";

  let avatarUrl: string | null = null;
  if (user?.avatar) {
    const ext = user.avatar.startsWith("a_") ? "gif" : "png";
    avatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`;
  }

  const name = user?.global_name || user?.username || "Polar";
  const statusText = data ? STATUS_LABELS[status] || status : "Connecting...";

  return (
    <section className="section section--slim">
      <div className="container">
        <div className="dc-profile">
          <div className="dc-av-ring" style={{ ["--ring" as string]: color }}>
            {avatarUrl ? (
              <img className="dc-av-lg" src={avatarUrl} alt={name} />
            ) : (
              <div className="dc-av-lg dc-av-lg-fb">P</div>
            )}
            <span
              className="dc-dot-lg"
              style={{ background: color, boxShadow: `0 0 0 4px var(--bg), 0 0 12px ${color}` }}
            />
          </div>
          <h2 className="dc-name-lg">{name}</h2>
          <span className="dc-status-pill">
            <span className="dc-dot-sm" style={{ background: color }} />
            {statusText}
          </span>
        </div>
      </div>
    </section>
  );
}
