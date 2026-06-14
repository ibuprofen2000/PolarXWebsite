import { useEffect, useRef, useState } from "react";

export interface LanyardActivityAssets {
  large_image?: string;
  large_text?: string;
  small_image?: string;
  small_text?: string;
}

export interface LanyardActivity {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  application_id?: string;
  assets?: LanyardActivityAssets;
}

export interface LanyardSpotify {
  song: string;
  artist: string;
  album_art_url: string;
  track_id: string;
  timestamps?: { start: number; end: number };
}

export interface LanyardData {
  discord_user: {
    id: string;
    username: string;
    global_name?: string | null;
    avatar?: string | null;
  };
  discord_status: "online" | "idle" | "dnd" | "offline";
  listening_to_spotify: boolean;
  spotify: LanyardSpotify | null;
  activities: LanyardActivity[];
}

/**
 * Subscribes to a Discord user's presence via the Lanyard WebSocket API.
 * Auto-reconnects on disconnect, mirroring the original site behaviour.
 */
export function useLanyard(discordId: string): LanyardData | null {
  const [data, setData] = useState<LanyardData | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    let heartbeat: ReturnType<typeof setInterval> | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let closedByEffect = false;

    const connect = () => {
      const ws = new WebSocket("wss://api.lanyard.rest/socket");
      wsRef.current = ws;

      ws.addEventListener("open", () => {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: discordId } }));
      });

      ws.addEventListener("message", (e) => {
        const msg = JSON.parse(e.data);
        if (msg.op === 1) {
          heartbeat = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
          }, msg.d.heartbeat_interval);
        }
        if (msg.op === 0) setData(msg.d as LanyardData);
      });

      ws.addEventListener("close", () => {
        if (heartbeat) clearInterval(heartbeat);
        if (!closedByEffect) reconnectTimer = setTimeout(connect, 5000);
      });

      ws.addEventListener("error", () => ws.close());
    };

    connect();

    return () => {
      closedByEffect = true;
      if (heartbeat) clearInterval(heartbeat);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      wsRef.current?.close();
    };
  }, [discordId]);

  return data;
}
