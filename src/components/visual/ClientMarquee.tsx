import { clients } from "@/config/site";

export function ClientMarquee() {
  const names = clients.map((c) => c.name);
  const track = [...names, ...names];

  return (
    <div className="marquee border-y border-stone-800/80 bg-stone-950 py-4" aria-hidden>
      <div className="marquee__track">
        {track.map((name, i) => (
          <span key={`${name}-${i}`} className="marquee__item">
            {name}
            <span className="marquee__sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}