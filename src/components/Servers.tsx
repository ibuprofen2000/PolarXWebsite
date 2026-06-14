import { useEffect, useState } from "react";
import { compactNum, useServers, type ServerResult } from "@/hooks/useServers";
import { attachCardTilt } from "@/hooks/useInteractive";
import { CountUp } from "@/components/CountUp";
import { ArrowOutIcon } from "@/components/icons";

function useAgoLabel(lastUpdated: number | null) {
  const [label, setLabel] = useState("connecting…");
  useEffect(() => {
    if (!lastUpdated) return;
    const update = () => {
      const ago = Math.floor((Date.now() - lastUpdated) / 1000);
      if (ago < 5) setLabel("just updated");
      else if (ago < 60) setLabel("updated " + ago + "s ago");
      else if (ago < 3600) setLabel("updated " + Math.floor(ago / 60) + "m ago");
      else setLabel("updated " + Math.floor(ago / 3600) + "h ago");
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [lastUpdated]);
  return label;
}

function ServerCard({ result }: { result: ServerResult }) {
  const { config, data } = result;
  const name = data ? data.guild.name : config.invite;
  const members = data?.approximate_member_count ?? null;
  const online = data?.approximate_presence_count ?? null;

  let iconUrl: string | null = null;
  if (data?.guild.icon) {
    const ext = data.guild.icon.startsWith("a_") ? "gif" : "png";
    iconUrl = `https://cdn.discordapp.com/icons/${data.guild.id}/${data.guild.icon}.${ext}?size=128`;
  }

  return (
    <a
      ref={(node) => {
        if (node) attachCardTilt(node);
      }}
      className="srv-card reveal visible"
      href={`https://discord.gg/${config.invite}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{ ["--accent-srv" as string]: config.accent }}
    >
      <div className="srv-shine" />
      <div className="srv-top">
        {iconUrl ? (
          <img className="srv-icon" src={iconUrl} alt="" loading="lazy" />
        ) : (
          <div className="srv-icon-fb">{(name[0] || "?").toUpperCase()}</div>
        )}
        <div className="srv-meta">
          <span className="srv-role-tag">{config.role}</span>
          <h3 className="srv-name">{name}</h3>
        </div>
        <ArrowOutIcon />
      </div>
      <div className="srv-stats">
        <div className="srv-stat">
          <span className="srv-dot srv-dot-online" />
          <CountUp className="srv-stat-num" target={online} />
          <span className="srv-stat-lbl">online</span>
        </div>
        <div className="srv-stat">
          <span className="srv-dot srv-dot-total" />
          <CountUp className="srv-stat-num" target={members} />
          <span className="srv-stat-lbl">members</span>
        </div>
      </div>
    </a>
  );
}

// Live Discord servers grid + total. Rendered inside the FiveM portfolio modal.
export function ServersPanel() {
  const { results, total, lastUpdated, loading } = useServers();
  const ago = useAgoLabel(lastUpdated);

  return (
    <div className="srv-panel">
      <div className="srv-panel-head">
        <span className="eyebrow">
          Live <span className="eyebrow-sep">·</span> <span id="srvUpdatedAgo">{ago}</span>
        </span>
        <div className="srv-total">
          <CountUp className="srv-total-num" target={total} format={compactNum} />
          <span className="srv-total-lbl">
            total <em className="serif-em">members</em>
          </span>
        </div>
      </div>
      <div className="srv-grid" id="srvGrid">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="srv-card srv-skeleton" />
            ))
          : results.map((r) => <ServerCard key={r.config.invite} result={r} />)}
      </div>
    </div>
  );
}
