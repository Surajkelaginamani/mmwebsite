import { createFileRoute } from "@tanstack/react-router";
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
} from "lucide-react";
import phoneMockup from "@/assets/mealmitra-phone.png";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const box = size === "sm" ? "h-8 w-8 text-base" : "h-10 w-10 text-lg";
  const text = size === "sm" ? "text-lg" : "text-xl";
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${box} grid place-items-center rounded-xl bg-gradient-brand text-brand-foreground font-display font-extrabold shadow-soft`}
      >
        M
      </div>
      <span className={`${text} font-display font-extrabold tracking-tight text-brand`}>
        MealMitra
      </span>
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 sm:px-8">
        <Logo />
        <a
          href="#download"
          className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow sm:px-5"
        >
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Download APK</span>
          <span className="sm:hidden">APK</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="download" className="relative overflow-hidden bg-hero">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-6">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Early Access · Bypassing Play Store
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
            <a
              href="#install"
              className="group inline-flex items-center gap-3 rounded-2xl bg-brand px-6 py-4 text-base font-semibold text-brand-foreground shadow-glow transition hover:-translate-y-0.5"
            >
              <Smartphone className="h-5 w-5" />
              Download Android APK
            </a>
            <button
              disabled
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-2xl border border-border bg-muted/60 px-5 py-4 text-base font-semibold text-muted-foreground"
            >
              <Apple className="h-5 w-5" />
              iOS (Coming Soon)
            </button>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            Version 1.0.0 · Early Access · 55 MB
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-success" /> Verified home
              kitchens
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-success" /> No hidden fees
            </span>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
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
    <div className="mx-auto max-w-2xl text-center">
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
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Problem"
          title="The gap in the daily food ecosystem."
          subtitle="Millions of tiffin subscriptions still run on paper notebooks and word-of-mouth. Both sides lose."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            { title: "For Customers", items: customer, accent: "bg-brand/10 text-brand" },
            { title: "For Home Kitchens", items: kitchen, accent: "bg-success/10 text-success" },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-border bg-card p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${card.accent}`}
              >
                {card.title}
              </span>
              <ul className="mt-6 space-y-5">
                {card.items.map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-muted text-foreground">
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
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Solution"
          title="Three tiers, one tiffin."
          subtitle="Everything a modern tiffin subscription needs — bundled into one calm, reliable app."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-soft">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {body}
              </p>
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-success/10 opacity-0 transition group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Install() {
  const steps = [
    {
      icon: Download,
      title: "Download the APK",
      body: "Tap the Download Android APK button above. The MealMitra.apk file (55 MB) will save to your device.",
    },
    {
      icon: MousePointerClick,
      title: "Open the file",
      body: "Find MealMitra.apk in your Downloads folder or notification tray, then tap it to begin installation.",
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
          subtitle="Since we're bypassing the Play Store for early access, here's how to get MealMitra running in under a minute."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className="relative rounded-3xl border border-border bg-card p-7 shadow-soft"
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

        <div className="mt-10 rounded-3xl border border-brand/20 bg-gradient-brand p-8 text-center shadow-glow sm:p-10">
          <h3 className="font-display text-2xl font-extrabold text-brand-foreground sm:text-3xl">
            Ready to ditch the notebook?
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-sm text-brand-foreground/85 sm:text-base">
            Join the earliest wave of kitchens and subscribers shaping how India eats every day.
          </p>
          <a
            href="#download"
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-background px-6 py-3.5 text-base font-semibold text-brand shadow-soft transition hover:-translate-y-0.5"
          >
            <Smartphone className="h-5 w-5" />
            Download Android APK
          </a>
          <p className="mt-3 text-xs text-brand-foreground/70">
            Version 1.0.0 · Early Access · 55 MB
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-8 sm:px-8 sm:flex sm:justify-between">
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

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Install />
      </main>
      <Footer />
    </div>
  );
}
