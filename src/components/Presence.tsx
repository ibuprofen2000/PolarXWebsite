import { useEffect, useState } from "react";
import type { LanyardData } from "@/hooks/useLanyard";
import { ControllerIcon, SpotifyIcon } from "@/components/icons";

function fmt(s: number): string {
  if (!isFinite(s) || s < 0) return "0:00";
  return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}

const TYPE_LABELS = ["PLAYING", "STREAMING", "LISTENING TO", "WATCHING", "", "COMPETING IN"];

function Spotify({ data }: { data: LanyardData | null }) {
  const [, setTick] = useState(0);
  const [muted, setMuted] = useState(true);

  const playing = !!(data?.spotify && data.listening_to_spotify);
  const sp = data?.spotify;

  // Drive the progress bar once per second while a track is playing.
  useEffect(() => {
    if (!playing || !sp?.timestamps) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [playing, sp?.timestamps]);

  // Reset the embed visibility whenever playback stops.
  useEffect(() => {
    if (!playing) setMuted(true);
  }, [playing]);

  let elapsed = 0;
  let dur = 0;
  if (playing && sp?.timestamps) {
    dur = (sp.timestamps.end - sp.timestamps.start) / 1000;
    elapsed = Math.max(0, (Date.now() - sp.timestamps.start) / 1000);
  }
  const pct = dur > 0 ? Math.min(100, (elapsed / dur) * 100) : 0;

  return (
    <div className="card card-spotify" id="spCard">
      {!playing ? (
        <div className="sp-idle" id="spIdle">
          <span className="sp-logo">
            <SpotifyIcon />
          </span>
          <span className="sp-idle-text">Not listening right now</span>
        </div>
      ) : (
        <div className="sp-playing" id="spPlaying" style={{ display: "flex" }}>
          <div className="sp-art-wrap">
            <img className="sp-art" id="spArt" src={sp?.album_art_url} alt="Album art" />
            <button
              className={"sp-mute-btn" + (!muted ? " active" : "")}
              id="spMuteBtn"
              title="Play preview"
              onClick={() => setMuted((m) => !m)}
            >
              <svg className="sp-mute-icon" width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                {muted ? (
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                ) : (
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4l-1.88 1.88L12 7.76V4z" />
                )}
              </svg>
            </button>
          </div>
          <div className="sp-meta">
            <span className="sp-label">
              <SpotifyIcon size={12} />
              LISTENING NOW
            </span>
            <div className="sp-song" id="spSong">{sp?.song || "—"}</div>
            <div className="sp-artist" id="spArtist">{sp?.artist || "—"}</div>
          </div>
          <div className="sp-bar">
            <span className="sp-t" id="spCur">{fmt(elapsed)}</span>
            <div className="sp-track">
              <div className="sp-fill" id="spFill" style={{ width: pct + "%" }} />
            </div>
            <span className="sp-t" id="spDur">{fmt(dur)}</span>
          </div>
          {!muted && sp?.track_id && (
            <iframe
              id="spEmbed"
              className="sp-embed"
              allow="encrypted-media"
              loading="lazy"
              src={`https://open.spotify.com/embed/track/${sp.track_id}?theme=0&utm_source=generator`}
            />
          )}
        </div>
      )}
    </div>
  );
}

function Rpc({ data }: { data: LanyardData | null }) {
  const activity = (data?.activities || []).find((a) => a.type !== 4 && a.id !== "spotify:1");

  let thumb: string | null = null;
  if (activity?.assets?.large_image) {
    let imgSrc = activity.assets.large_image;
    if (imgSrc.startsWith("mp:external/")) {
      imgSrc = "https://media.discordapp.net/external/" + imgSrc.slice(12);
    } else if (!imgSrc.startsWith("http")) {
      imgSrc = `https://cdn.discordapp.com/app-assets/${activity.application_id}/${imgSrc}.png`;
    }
    thumb = imgSrc;
  }

  return (
    <div className="card card-rpc" id="rpcCard">
      {!activity ? (
        <div className="rpc-idle" id="rpcIdle" style={{ display: "flex" }}>
          <div className="rpc-icon-wrap">
            <ControllerIcon />
          </div>
          <div className="rpc-text">
            <span className="rpc-label">Currently Working On</span>
            <span className="rpc-name">Nothing right now</span>
          </div>
        </div>
      ) : (
        <div className="rpc-active" id="rpcActive" style={{ display: "flex" }}>
          {thumb ? (
            <img className="rpc-thumb" id="rpcThumb" src={thumb} alt="" />
          ) : (
            <div className="rpc-icon-wrap" id="rpcIconFallback">🎮</div>
          )}
          <div className="rpc-text">
            <span className="rpc-label" id="rpcLabel">{TYPE_LABELS[activity.type] || "ACTIVITY"}</span>
            <span className="rpc-name" id="rpcName">{activity.name || ""}</span>
            <span className="rpc-detail" id="rpcDetail">{activity.details || activity.state || ""}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function Presence({ data }: { data: LanyardData | null }) {
  return (
    <section className="section section--slim">
      <div className="container">
        <div className="presence-head">
          <span className="eyebrow">Currently</span>
          <h2 className="section-title section-title--sm">
            What I'm <em className="serif-em">up to.</em>
          </h2>
        </div>
        <div className="bento-mid">
          <Spotify data={data} />
          <Rpc data={data} />
        </div>
      </div>
    </section>
  );
}
