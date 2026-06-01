import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "303 Services — Premium Community Access" },
      {
        name: "description",
        content:
          "303 Services — premium socials, official websites, and exclusive community access. Real-time status, neon cyberpunk dashboard.",
      },
      { property: "og:title", content: "303 Services" },
      {
        property: "og:description",
        content: "Premium Socials • Official Websites • Community Access",
      },
    ],
    links: [
      { rel: "icon", href: "/icon.ico", type: "image/x-icon" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=JetBrains+Mono:wght@400;600&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

type StatusKind = "checking" | "up" | "slow" | "down";
type SiteStatus = { status: StatusKind; ms: number | null };

const SITES = [
  {
    emoji: "🌐",
    title: "Official 303 Shop",
    description: "The official storefront. Verified products, instant delivery.",
    url: "https://303.mysellauth.com/",
    accent: "var(--neon-pink)",
  },
  {
    emoji: "🚀",
    title: "303 Website",
    description: "Main hub. Browse offers, discover drops, stay updated.",
    url: "https://303shop.vercel.app/",
    accent: "var(--neon-blue)",
  },
  {
    emoji: "❓",
    title: "FAQ Website",
    description: "Answers to every question. Setup, support, policies.",
    url: "https://zws999.github.io/faq/",
    accent: "var(--neon-green)",
  },
  {
    emoji: "💎",
    title: "Donator Website",
    description: "Exclusive perks for supporters. Priority access & rewards.",
    url: "https://zws999.github.io/website1/",
    accent: "var(--neon-orange)",
  },
];

function Index() {
  return (
    <>
      <MeshBackground />
      <StarsField />
      <CursorGlow />
      <SocialButtons />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <SitesSection />
        <Footer />
      </main>
    </>
  );
}

function MeshBackground() {
  return (
    <>
      <div className="mesh-bg" />
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          className="blob animate-float-blob"
          style={{
            width: 520,
            height: 520,
            top: "-10%",
            left: "-8%",
            background: "var(--neon-green)",
            animationDelay: "0s",
          }}
        />
        <div
          className="blob animate-float-blob"
          style={{
            width: 480,
            height: 480,
            top: "-8%",
            right: "-6%",
            background: "var(--neon-red)",
            animationDelay: "-6s",
          }}
        />
        <div
          className="blob animate-float-blob"
          style={{
            width: 560,
            height: 560,
            bottom: "-12%",
            left: "-10%",
            background: "var(--neon-orange)",
            animationDelay: "-12s",
          }}
        />
        <div
          className="blob animate-float-blob"
          style={{
            width: 600,
            height: 600,
            bottom: "-14%",
            right: "-10%",
            background: "var(--neon-blue)",
            animationDelay: "-3s",
          }}
        />
        <div
          className="blob animate-float-blob"
          style={{
            width: 700,
            height: 700,
            top: "30%",
            left: "30%",
            background: "var(--neon-pink)",
            animationDelay: "-9s",
            opacity: 0.45,
          }}
        />
        <div className="scanline" />
      </div>
    </>
  );
}

function StarsField() {
  const stars = Array.from({ length: 70 });
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {stars.map((_, i) => {
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const size = Math.random() * 2 + 1;
        return (
          <span
            key={i}
            className="star"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let rx = 0,
      ry = 0,
      tx = 0,
      ty = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (ref.current) {
        ref.current.style.transform = `translate(${tx - 200}px, ${ty - 200}px)`;
      }
    };
    let raf = 0;
    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div
        ref={ref}
        className="pointer-events-none fixed top-0 left-0 z-[60] hidden md:block"
        style={{
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, oklch(0.75 0.32 340 / 0.18), transparent 60%)",
          filter: "blur(20px)",
          mixBlendMode: "screen",
        }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[61] hidden md:block rounded-full"
        style={{
          width: 36,
          height: 36,
          border: "1.5px solid oklch(0.85 0.3 145 / 0.9)",
          boxShadow: "0 0 18px oklch(0.85 0.3 145 / 0.8)",
        }}
      />
    </>
  );
}

function SocialButtons() {
  const items = [
    { src: "/discord.png", href: "https://discord.gg/UrBksZjjSS", label: "Discord" },
    { src: "/telegram.png", href: "https://t.me/serviices303", label: "Telegram" },
  ];
  return (
    <div className="fixed top-5 right-5 z-50 flex gap-3">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={it.label}
          className="glass glow-border group relative grid place-items-center w-12 h-12 md:w-14 md:h-14 rounded-2xl transition-transform duration-300 hover:scale-110"
          style={{ boxShadow: "0 0 24px oklch(0.75 0.32 340 / 0.35)" }}
        >
          <img
            src={it.src}
            alt={it.label}
            className="w-6 h-6 md:w-7 md:h-7 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] group-hover:scale-110 transition-transform"
          />
          <span className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <span
              className="absolute top-0 left-0 h-full w-1/3 opacity-60"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(1 0 0 / 0.4), transparent)",
                animation: "shine 2.6s ease-in-out infinite",
              }}
            />
          </span>
        </a>
      ))}
    </div>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const phrases = [
    "Premium Socials.",
    "Verified Drops.",
    "Exclusive Access.",
    "Welcome to 303.",
  ];
  useEffect(() => {
    let p = 0,
      c = 0,
      del = false;
    const tick = () => {
      const cur = phrases[p];
      if (!del) {
        c++;
        setTyped(cur.slice(0, c));
        if (c === cur.length) {
          del = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        c--;
        setTyped(cur.slice(0, c));
        if (c === 0) {
          del = false;
          p = (p + 1) % phrases.length;
        }
      }
      setTimeout(tick, del ? 35 : 75);
    };
    const t = setTimeout(tick, 600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-16 pt-28 pb-20">
      <div className="grid lg:grid-cols-12 gap-10 w-full max-w-7xl mx-auto items-center">
        <div className="lg:col-span-7 space-y-8 animate-[fade-in_0.9s_ease-out]">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 font-mono text-xs">
            <span
              className="w-2 h-2 rounded-full animate-pulse-glow"
              style={{ background: "var(--neon-green)", color: "var(--neon-green)" }}
            />
            <span className="text-white/80">COMMUNITY ONLINE</span>
            <LiveClock />
          </div>

          <h1 className="font-display font-black leading-[0.95] tracking-tight text-[clamp(3.2rem,9vw,7.5rem)]">
            <span className="gradient-text">303</span>
            <br />
            <span
              className="neon-text"
              style={{ color: "oklch(0.95 0.05 330)" }}
            >
              Services
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-white/85 max-w-xl">
            Premium Socials <span className="text-white/40">•</span> Official Websites{" "}
            <span className="text-white/40">•</span> Community Access
          </p>

          <p className="font-mono text-sm md:text-base text-white/70 h-6">
            <span style={{ color: "var(--neon-green)" }}>{"> "}</span>
            {typed}
            <span className="inline-block w-2 h-4 align-middle ml-0.5 animate-pulse bg-white/80" />
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#sites"
              className="glow-border glass relative overflow-hidden rounded-2xl px-7 py-4 font-display font-bold tracking-wider text-sm uppercase transition-transform hover:scale-[1.03]"
              style={{ boxShadow: "0 0 30px oklch(0.75 0.32 340 / 0.45)" }}
            >
              <span className="relative z-10">Enter The Grid</span>
              <span
                className="absolute inset-0 -z-0 opacity-50"
                style={{
                  background:
                    "linear-gradient(120deg, transparent, oklch(1 0 0 / 0.25), transparent)",
                  animation: "shine 2.4s ease-in-out infinite",
                }}
              />
            </a>
            <a
              href="https://discord.gg/UrBksZjjSS"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl px-7 py-4 font-display font-bold tracking-wider text-sm uppercase border border-white/15 transition-all hover:border-white/40 hover:scale-[1.03]"
            >
              Join Community
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <HolographicPanel />
        </div>
      </div>
    </section>
  );
}

function LiveClock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="text-white/60 ml-2 border-l border-white/15 pl-2">
      {t.toLocaleTimeString([], { hour12: false })}
    </span>
  );
}

function HolographicPanel() {
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 28 }, () => Math.random())
  );
  useEffect(() => {
    const id = setInterval(() => {
      setBars((b) => b.map(() => Math.random() * 0.9 + 0.1));
    }, 180);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative animate-float-y">
      <div
        className="glass glow-border rounded-3xl p-6 md:p-7"
        style={{
          boxShadow: "0 30px 80px -20px oklch(0.75 0.32 340 / 0.5)",
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="font-mono text-xs text-white/70">303 PANEL</div>
          <span
            className="font-mono text-[10px] px-2 py-1 rounded-full"
            style={{
              background: "oklch(0.85 0.3 145 / 0.15)",
              color: "var(--neon-green)",
              border: "1px solid oklch(0.85 0.3 145 / 0.4)",
            }}
          >
            LIVE
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: "Members", val: "12.4k", c: "var(--neon-green)" },
            { label: "Uptime", val: "99.9%", c: "var(--neon-blue)" },
            { label: "Latency", val: "32ms", c: "var(--neon-pink)" },
          ].map((m) => (
            <div
              key={m.label}
              className="glass rounded-xl p-3 text-center"
              style={{ borderColor: "oklch(1 0 0 / 0.1)" }}
            >
              <div
                className="font-display font-bold text-xl"
                style={{ color: m.c, textShadow: `0 0 12px ${m.c}` }}
              >
                {m.val}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/60 mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="font-mono text-[10px] text-white/60 mb-2">
          <span>SIGNAL FEED</span>
        </div>
        <div className="flex items-end gap-1 h-24 rounded-xl glass p-2">
          {bars.map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm transition-all duration-150"
              style={{
                height: `${v * 100}%`,
                background: `linear-gradient(180deg, var(--neon-pink), var(--neon-blue))`,
                boxShadow: "0 0 8px oklch(0.75 0.32 340 / 0.7)",
              }}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-5 font-mono text-xs">
          <div className="glass rounded-lg p-3">
            <div className="text-white/90">303 SECURE</div>
          </div>
          <div className="glass rounded-lg p-3">
            <div className="text-white/90">PREMIUM</div>
          </div>
        </div>
      </div>

    </div>
  );
}

function Marquee() {
  const item = (
    <span className="font-display font-black text-5xl md:text-7xl tracking-tight mx-12">
      <span className="neon-text" style={{ color: "var(--neon-pink)" }}>
        discord.gg/303services
      </span>
      <span className="mx-8 text-white/30">●</span>
      <span className="neon-text" style={{ color: "var(--neon-blue)" }}>
        303 SERVICES
      </span>
      <span className="mx-8 text-white/30">●</span>
      <span className="neon-text" style={{ color: "var(--neon-green)" }}>
        PREMIUM ACCESS
      </span>
      <span className="mx-8 text-white/30">●</span>
    </span>
  );
  return (
    <section className="relative py-10 overflow-hidden border-y border-white/10 glass">
      <div className="marquee-track">
        {item}
        {item}
      </div>
    </section>
  );
}

function SitesSection() {
  return (
    <section id="sites" className="relative px-6 md:px-16 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-white/60 mb-3">
              Network
            </div>
            <h2 className="font-display font-black text-4xl md:text-6xl">
              Official <span className="gradient-text">Websites</span>
            </h2>
          </div>
          <div className="glass rounded-2xl px-5 py-3 font-mono text-xs flex items-center gap-3">
            <span
              className="w-2 h-2 rounded-full animate-pulse-glow"
              style={{ background: "var(--neon-green)", color: "var(--neon-green)" }}
            />
            <span className="text-white/70">REAL-TIME STATUS · POLLING 1s</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SITES.map((s) => (
            <SiteCard key={s.url} site={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SiteCard({
  site,
}: {
  site: (typeof SITES)[number];
}) {
  const status = useLiveStatus(site.url);
  const tilt = useTilt();

  const statusMeta = (() => {
    switch (status.status) {
      case "up":
        return { label: "Working", color: "var(--neon-green)", icon: "✓" };
      case "slow":
        return { label: "Slow", color: "var(--neon-orange)", icon: "⚠" };
      case "down":
        return { label: "Unavailable", color: "var(--neon-red)", icon: "✕" };
      default:
        return { label: "Checking…", color: "var(--neon-blue)", icon: "◌" };
    }
  })();

  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMove}
      onMouseLeave={tilt.onLeave}
      className="glass glow-border group relative rounded-3xl p-7 overflow-hidden transition-transform duration-300"
      style={{
        boxShadow: `0 20px 60px -20px ${site.accent}`,
        transform: tilt.style,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"
        style={{ background: site.accent }}
      />

      <div className="relative flex items-start justify-between mb-5">
        <div
          className="text-5xl drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          style={{ filter: `drop-shadow(0 0 18px ${site.accent})` }}
        >
          {site.emoji}
        </div>
        <div
          className="flex items-center gap-2 glass rounded-full px-3 py-1.5 font-mono text-[11px]"
          style={{ borderColor: statusMeta.color }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse-glow"
            style={{ background: statusMeta.color, color: statusMeta.color }}
          />
          <span style={{ color: statusMeta.color }}>{statusMeta.label}</span>
          {status.ms != null && (
            <span className="text-white/60 border-l border-white/20 pl-2">
              {status.ms}ms
            </span>
          )}
        </div>
      </div>

      <h3 className="font-display font-bold text-2xl mb-2">{site.title}</h3>
      <p className="text-white/70 mb-6 leading-relaxed">{site.description}</p>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <code className="font-mono text-xs text-white/50 truncate max-w-[60%]">
          {new URL(site.url).hostname}
        </code>
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative overflow-hidden rounded-xl px-5 py-2.5 font-display font-bold text-xs uppercase tracking-wider transition-transform hover:scale-105"
          style={{
            background: `linear-gradient(120deg, ${site.accent}, oklch(0.75 0.32 340))`,
            color: "oklch(0.08 0.02 280)",
            boxShadow: `0 0 24px ${site.accent}`,
          }}
        >
          <span className="relative z-10">Open Website →</span>
          <span
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "linear-gradient(120deg, transparent, oklch(1 0 0 / 0.5), transparent)",
              animation: "shine 2.2s ease-in-out infinite",
            }}
          />
        </a>
      </div>
    </div>
  );
}

function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState("perspective(900px) rotateX(0) rotateY(0)");
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle(
      `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(0)`
    );
  };
  const onLeave = () =>
    setStyle("perspective(900px) rotateX(0) rotateY(0)");
  return { ref, style, onMove, onLeave };
}

function useLiveStatus(url: string): SiteStatus {
  const [state, setState] = useState<SiteStatus>({ status: "checking", ms: null });
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const check = async () => {
      const start = performance.now();
      try {
        const ctrl = new AbortController();
        const to = setTimeout(() => ctrl.abort(), 4000);
        await fetch(url, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
        clearTimeout(to);
        const ms = Math.round(performance.now() - start);
        if (cancelled) return;
        const status: StatusKind = ms < 600 ? "up" : ms < 1500 ? "slow" : "slow";
        setState({ status, ms });
      } catch {
        if (cancelled) return;
        setState({ status: "down", ms: null });
      } finally {
        if (!cancelled) timer = setTimeout(check, 1000);
      }
    };
    check();
    return () => {
      cancelled = true;
      clearTimeout(timer!);
    };
  }, [url]);
  return state;
}

function Footer() {
  return (
    <footer className="relative px-6 md:px-16 py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display font-bold text-2xl gradient-text">303</div>
        <p
          className="font-mono text-sm text-center neon-text"
          style={{ color: "oklch(0.9 0.1 330)" }}
        >
          © 2026 — Socials
        </p>
        <div className="flex items-center gap-2 font-mono text-xs text-white/60">
          <span
            className="w-2 h-2 rounded-full animate-pulse-glow"
            style={{ background: "var(--neon-green)", color: "var(--neon-green)" }}
          />
          ALL SYSTEMS NOMINAL
        </div>
      </div>
    </footer>
  );
}
