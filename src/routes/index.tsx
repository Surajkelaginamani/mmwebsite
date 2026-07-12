import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Smartphone,
  Apple,
  CalendarCheck,
  Receipt,
  Megaphone,
  NotebookPen,
  UtensilsCrossed,
  MessageCircleOff,
  ClipboardX,
  AlertTriangle,
  Download,
  Settings,
  MousePointerClick,
  ShieldCheck,
  Check,
  Menu,
  X,
  Clock,
  Sparkles,
} from "lucide-react";
import phoneMockup from "@/assets/mealmitra-phone.png";
import tiffinPacking from "@/assets/tiffin-packing.jpg";
import tiffinDelivery from "@/assets/tiffin-delivery.jpg";
import logoIcon from "@/assets/logo-icon.png";
import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack";
import ScrollVelocity from "@/components/ScrollVelocity";

export const Route = createFileRoute("/")({
  component: Landing,
});

type Platform = "android" | "ios";

function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const img = size === "sm" ? "h-10 w-10" : "h-14 w-14";
  const text = size === "sm" ? "text-xl" : "text-2xl";
  return (
    <div className="flex items-center gap-2">
      <img
        src={logoIcon}
        alt="MealMitra logo"
        width={56}
        height={56}
        className={`${img} min-w-[40px] animate-gentle-bob object-contain drop-shadow-sm transition-transform duration-500 hover:rotate-6 hover:scale-110`}
      />
      <span className={`${text} font-display font-extrabold tracking-tight`}>
        <span className="text-brand">Meal</span>
        <span className="text-success">Mitra</span>
      </span>
    </div>
  );
}

const NAV_LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Features" },
  { href: "#install", label: "Install" },
];

function Navbar({ onDownload }: { onDownload: (p: Platform) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 animate-fade-in border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a href="#top" className="shrink-0"><Logo /></a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onDownload("android")}
            className="hidden sm:inline-flex shrink-0 items-center gap-2 rounded-2xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            <Download className="h-4 w-4" />
            Download APK
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-foreground md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onDownload("android");
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground shadow-soft"
            >
              <Download className="h-4 w-4" />
              Download APK
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero({ onDownload }: { onDownload: (p: Platform) => void }) {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      {/* background photo — full-bleed with ken-burns */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <img
          src={tiffinPacking}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-30 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
      </div>

      {/* animated colour blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-brand/25 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-success/25 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />


      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-6">
        <div className="animate-slide-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Early Access · Launching Soon
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
            Your daily tiffin,{" "}
            <span className="text-brand">finally organized.</span>
          </h1>
          
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Connect with local home kitchens, manage your meal subscriptions,
            track leaves, and automate billing—all in one place.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onDownload("android")}
              className="group inline-flex items-center gap-3 rounded-2xl bg-brand px-6 py-4 text-base font-semibold text-brand-foreground shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-[1.02] animate-glow-pulse"
            >
              <Smartphone className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              Download for Android
            </button>
            <button
              onClick={() => onDownload("ios")}
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card/80 backdrop-blur px-5 py-4 text-base font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-brand/40"
            >
              <Apple className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-[-1px]" />
              Download for iOS
            </button>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            Version 1.0.0 · Early Access · Free during beta
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-success" /> Verified home kitchens
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-success" /> No hidden fees
            </span>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center animate-slide-right lg:max-w-none">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-25 blur-3xl animate-blob" />
          <span className="absolute inset-12 -z-10 rounded-full border-2 border-brand/30 animate-pulse-ring" />
          <span className="absolute inset-16 -z-10 rounded-full border-2 border-success/30 animate-pulse-ring" style={{ animationDelay: "1.2s" }} />
          <img
            src={phoneMockup}
            alt="MealMitra app dashboard showing today's meal, leave calendar, and monthly bill"
            width={900}
            height={1200}
            className="animate-float w-full max-w-sm drop-shadow-2xl lg:max-w-md"
          />
        </div>

      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl animate-fade-up text-center">
      <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

function Problem() {
  const customer = [
    { icon: UtensilsCrossed, text: "Finding hygienic, home-style meals is a daily struggle." },
    { icon: Receipt, text: "Still paying full price for missed meals during holidays." },
    { icon: MessageCircleOff, text: "Scattered WhatsApp chats for menus, dues, and updates." },
  ];
  const kitchen = [
    { icon: NotebookPen, text: "Tracking dozens of subscriptions manually in paper notebooks." },
    { icon: ClipboardX, text: "Calculating skipped meals sparks constant billing disputes." },
    { icon: AlertTriangle, text: "No easy way to broadcast menu changes or closures." },
  ];

  return (
    <section id="problem" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-0 w-1/2 overflow-hidden">
        <img
          src={tiffinDelivery}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/70 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Problem"
          title="The gap in the daily food ecosystem."
          subtitle="Millions of tiffin subscriptions still run on paper notebooks and word-of-mouth. Both sides lose."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            { title: "For Customers", items: customer, accent: "bg-brand/10 text-brand" },
            { title: "For Home Kitchens", items: kitchen, accent: "bg-success/10 text-success" },
          ].map((card, ci) => (
            <div
              key={card.title}
              className="animate-fade-up rounded-3xl border border-border bg-card/90 backdrop-blur p-8 shadow-soft transition duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-glow"
              style={{ animationDelay: `${ci * 120}ms` }}
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${card.accent}`}
              >
                {card.title}
              </span>
              <ul className="mt-6 space-y-5">
                {card.items.map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 animate-gentle-bob place-items-center rounded-2xl bg-muted text-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="pt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section className="relative bg-surface py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {[
          { src: tiffinPacking, title: "Cooked with care", body: "Home kitchens plate meals fresh, every single morning." },
          { src: tiffinDelivery, title: "Delivered on time", body: "Riders reach students & professionals — hot, hygienic, on schedule." },
        ].map((c, i) => (
          <div
            key={c.title}
            className="group relative overflow-hidden rounded-3xl shadow-soft animate-fade-up"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <img
              src={c.src}
              alt={c.title}
              width={1536}
              height={1024}
              loading="lazy"
              className="h-72 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{c.title}</h3>
              <p className="mt-1 text-sm text-white/85">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Solution() {
  const features = [
    {
      icon: CalendarCheck,
      title: "Smart Leave Calendar",
      body: "Mark a holiday in advance and delivery pauses automatically. Billing adjusts — without a single phone call.",
    },
    {
      icon: Receipt,
      title: "Automated Billing",
      body: "The Digital Khata calculates dues based exactly on what was delivered and what was skipped. Zero disputes.",
    },
    {
      icon: Megaphone,
      title: "Real-Time Broadcasts",
      body: "Kitchens instantly notify every subscriber about today's menu, delays, or emergency closures.",
    },
  ];

  return (
    <section id="solution" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Solution"
          title="Three tiers, one tiffin."
          subtitle="Everything a modern tiffin subscription needs — bundled into one calm, reliable app."
        />

        <ScrollStack className="mt-2" rotationAmount={0.35} blurAmount={0.4}>
          {features.map(({ icon: Icon, title, body }, i) => (
            <ScrollStackItem
              key={title}
              itemClassName="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-glow"
            >
              <div className="mb-6 grid h-14 w-14 animate-gentle-bob place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-soft transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {body}
              </p>
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-success/10 opacity-0 transition group-hover:opacity-100" />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

function Install({ onDownload }: { onDownload: (p: Platform) => void }) {
  const steps = [
    {
      icon: Download,
      title: "Tap Download",
      body: "Hit the Download button. Once the app is live, the MealMitra installer will save straight to your device.",
    },
    {
      icon: MousePointerClick,
      title: "Open the file",
      body: "Find MealMitra in your Downloads folder or notification tray, then tap it to begin installation.",
    },
    {
      icon: Settings,
      title: "Allow & Install",
      body: 'If prompted, tap "Settings" and enable "Install from Unknown Sources", then return and tap Install.',
    },
  ];

  return (
    <section id="install" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Installation Guide"
          title="Install in three simple steps."
          subtitle="When early access opens, here's how to get MealMitra running in under a minute."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className="relative rounded-3xl border border-border bg-card p-7 shadow-soft animate-fade-up transition duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-glow"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-extrabold text-brand/20">
                  0{i + 1}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-success/10 text-success">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-3xl border border-brand/20 bg-gradient-brand p-8 text-center shadow-glow transition duration-500 hover:-translate-y-1 hover:scale-[1.01] sm:p-10">
          <h3 className="font-display text-2xl font-extrabold text-brand-foreground sm:text-3xl">
            Ready to ditch the notebook?
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm text-brand-foreground/85 sm:text-base">
            Join the earliest wave of kitchens and subscribers shaping how India eats every day.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onDownload("android")}
              className="inline-flex items-center gap-3 rounded-2xl bg-background px-6 py-3.5 text-base font-semibold text-brand shadow-soft transition hover:-translate-y-0.5"
            >
              <Smartphone className="h-5 w-5" />
              Android
            </button>
            <button
              onClick={() => onDownload("ios")}
              className="inline-flex items-center gap-3 rounded-2xl border border-brand-foreground/30 bg-brand-foreground/10 px-6 py-3.5 text-base font-semibold text-brand-foreground backdrop-blur transition hover:-translate-y-0.5"
            >
              <Apple className="h-5 w-5" />
              iOS
            </button>
          </div>
          <p className="mt-3 text-xs text-brand-foreground/70">
            Version 1.0.0 · Early Access
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
        <Logo size="sm" />
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#" className="transition hover:text-brand">Privacy Policy</a>
          <a href="#" className="transition hover:text-brand">Terms of Service</a>
        </nav>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © 2026 MealMitra. Crafted for home kitchens across India.
      </div>
    </footer>
  );
}

function ComingSoonModal({
  platform,
  onClose,
}: {
  platform: Platform;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const isIos = platform === "ios";
  const Icon = isIos ? Apple : Smartphone;
  const label = isIos ? "iOS App" : "Android APK";

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center px-4 py-6 animate-fade-up"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-foreground/60 backdrop-blur-md"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-glow">
        {/* gradient banner */}
        <div className="relative h-32 overflow-hidden bg-gradient-brand">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-brand-foreground/15 blur-2xl" />
          <div className="absolute -bottom-8 -right-4 h-28 w-28 rounded-full bg-success/40 blur-2xl" />
          <div className="relative flex h-full items-center justify-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-foreground/15 backdrop-blur">
              <Icon className="h-8 w-8 text-brand-foreground" />
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-brand-foreground/15 text-brand-foreground backdrop-blur transition hover:bg-brand-foreground/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-7 text-center sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
            <Clock className="h-3.5 w-3.5" />
            Coming Soon
          </span>
          <h3 className="mt-4 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            {label} is almost ready!
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            We're putting the final touches on MealMitra. Early access opens
            very soon — thanks for being one of the first to believe in us.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-border bg-muted/60 px-4 py-3 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-4 w-4 text-brand" />
            You'll be the first to know when we launch.
          </div>

          <button
            onClick={onClose}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

function Landing() {
  const [modal, setModal] = useState<Platform | null>(null);
  const open = (p: Platform) => setModal(p);
  const close = () => setModal(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar onDownload={open} />
      <main>
        <Hero onDownload={open} />

        <Problem />
        <Showcase />
        <Solution />
        <Install onDownload={open} />
      </main>
      <Footer />
      {modal && <ComingSoonModal platform={modal} onClose={close} />}
    </div>
  );
}
