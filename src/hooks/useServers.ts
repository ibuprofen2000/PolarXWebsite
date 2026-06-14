import { useCallback, useEffect, useState } from "react";

export interface ServerConfig {
  invite: string;
  role: string;
  accent: string;
}

export interface InviteData {
  guild: { id: string; name: string; icon: string | null };
  approximate_member_count?: number;
  approximate_presence_count?: number;
}

export interface ServerResult {
  config: ServerConfig;
  data: InviteData | null;
}

export const SERVERS: ServerConfig[] = [
  { invite: "sohrp", role: "Custom Scripts", accent: "#ff1c90" },
  { invite: "theaverp", role: "Custom Scripts & Development — Active", accent: "#f82424" },
  { invite: "pgrz", role: "Custom Scripts & Lead Dev — Active", accent: "#2be453" },
  { invite: "lostkos", role: "Custom Scripts & Lead Dev — Inactive", accent: "#098cd8" },
];

async function fetchInvite(code: string): Promise<InviteData | null> {
  try {
    const res = await fetch(
      `https://discord.com/api/v10/invites/${code}?with_counts=true&with_expiration=true`
    );
    if (!res.ok) throw new Error("HTTP " + res.status);
    return (await res.json()) as InviteData;
  } catch (err) {
    console.warn("Invite fetch failed for", code, err);
    return null;
  }
}

export function useServers(refreshMs = 5 * 60 * 1000) {
  const [results, setResults] = useState<ServerResult[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const data = await Promise.all(SERVERS.map((s) => fetchInvite(s.invite)));
    let sum = 0;
    data.forEach((d) => {
      if (d && d.approximate_member_count) sum += d.approximate_member_count;
    });
    setResults(SERVERS.map((config, i) => ({ config, data: data[i] })));
    setTotal(sum > 0 ? sum : null);
    setLastUpdated(Date.now());
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, refreshMs);
    return () => clearInterval(id);
  }, [load, refreshMs]);

  return { results, total, lastUpdated, loading };
}

export function compactNum(n: number | null): string {
  if (n == null || isNaN(n)) return "—";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}
