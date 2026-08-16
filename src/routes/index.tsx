import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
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
  Globe,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import phoneMockup from "@/assets/mealmitra-phone.png";
import tiffinPacking from "@/assets/tiffin-packing.jpg";
import tiffinDelivery from "@/assets/tiffin-delivery.jpg";
import logoIcon from "@/assets/logo-icon.png";
import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack";
import ScrollVelocity from "@/components/ScrollVelocity";
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage";
import { useOutsideClick } from "@/hooks/use-outside-click";

export const Route = createFileRoute("/")({
  component: LandingWrapper,
});

type Platform = "android" | "ios";

/* ─── Scroll-reveal hook ──────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const checkVisible = () => {
      document.querySelectorAll(".scroll-reveal:not(.is-revealed)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) {
          el.classList.add("is-revealed");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 0px 0px" }
    );

    const attachObserver = () => {
      const els = document.querySelectorAll(".scroll-reveal");
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) {
          el.classList.add("is-revealed");
        } else {
          observer.observe(el);
        }
      });
    };

    const timer = setTimeout(attachObserver, 80);
    window.addEventListener("hashchange", checkVisible);
    window.addEventListener("scroll", checkVisible, { passive: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("hashchange", checkVisible);
      window.removeEventListener("scroll", checkVisible);
    };
  }, []);
}

/* ─── Logo ───────────────────────────────────────────────────── */
function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const [wiggle, setWiggle] = useState(false);
  const img = size === "sm" ? "h-9 w-9" : "h-10 w-10 sm:h-14 sm:w-14";
  const text = size === "sm" ? "text-lg" : "text-xl sm:text-2xl";
  return (
    <div className="flex items-center gap-2">
      <img
        src={logoIcon}
        alt="MealMitra logo"
        width={56}
        height={56}
        className={`${img} min-w-[36px] object-contain drop-shadow-sm cursor-pointer transition-transform duration-300 ${wiggle ? "animate-wiggle-once" : ""}`}
        onMouseEnter={() => setWiggle(true)}
        onAnimationEnd={() => setWiggle(false)}
      />
      <span className={`${text} font-display font-extrabold tracking-tight`}>
        <span className="text-brand">Meal</span>
        <span className="text-success">Mitra</span>
      </span>
    </div>
  );
}

/* ─── Language Switcher ───────────────────────────────────────── */
function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "mr" : "en")}
      aria-label="Switch language"
      className="group flex items-center gap-1 rounded-xl border border-border bg-card/80 px-2 py-1.5 text-xs font-semibold text-foreground backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-card hover:shadow-soft sm:gap-1.5 sm:rounded-2xl sm:px-3 sm:py-2"
    >
      <Globe className="h-3.5 w-3.5 text-brand transition-transform duration-300 group-hover:rotate-12" />
      <span className={`hidden xs:inline ${lang === "mr" ? "text-brand font-bold" : "text-muted-foreground"}`}>मराठी</span>
      <span className="text-border hidden xs:inline">|</span>
      <span className={`hidden xs:inline ${lang === "en" ? "text-brand font-bold" : "text-muted-foreground"}`}>EN</span>
      {/* Mobile: show only active language */}
      <span className="xs:hidden font-bold text-brand">{lang === "en" ? "EN" : "मर"}</span>
    </button>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────── */
function Navbar({ onDownload }: { onDownload: (p: Platform) => void }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const NAV_LINKS = [
    { href: "#problem", label: t("nav_problem") },
    { href: "#solution", label: t("nav_features") },
    { href: "#install", label: t("nav_install") },
  ];

  return (
    <header className="sticky top-0 z-40 animate-fade-in border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-8 sm:py-3.5">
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
          <LanguageSwitcher />
          <button
            onClick={() => onDownload("android")}
            className="hidden sm:inline-flex shrink-0 items-center gap-2 rounded-2xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            <Download className="h-4 w-4" />
            {t("nav_download_apk")}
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
              onClick={() => { setOpen(false); onDownload("android"); }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground shadow-soft"
            >
              <Download className="h-4 w-4" />
              {t("nav_download_apk")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
function Hero({ onDownload }: { onDownload: (p: Platform) => void }) {
  const { t, lang } = useLanguage();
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

      {/* animated morphing colour blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-brand/25 blur-3xl animate-blob animate-morph" />
      <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-success/25 blur-3xl animate-blob animate-morph" style={{ animationDelay: "-6s" }} />

      {/* Floating food emojis */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="absolute left-[8%] top-[18%] text-5xl animate-food-1 select-none" style={{ opacity: 0.45 }}>🥘</span>
        <span className="absolute left-[18%] top-[60%] text-4xl animate-food-2 select-none" style={{ opacity: 0.4 }}>🫕</span>
        <span className="absolute right-[12%] top-[30%] text-5xl animate-food-3 select-none" style={{ opacity: 0.35 }}>🍱</span>
        <span className="absolute right-[25%] top-[70%] text-3xl animate-food-1 select-none" style={{ opacity: 0.3, animationDelay: "-2s" }}>🫙</span>
        <span className="absolute left-[45%] top-[10%] text-4xl animate-food-2 select-none" style={{ opacity: 0.25, animationDelay: "-4s" }}>🍛</span>
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 md:py-24 lg:grid-cols-2 lg:gap-6">
        <div className="animate-slide-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            {t("hero_badge")}
          </span>
          <h1 className={`mt-4 font-display text-3xl font-extrabold leading-[1.08] text-foreground sm:text-4xl sm:mt-5 md:text-5xl lg:text-6xl ${lang === "mr" ? "font-devanagari" : ""}`}>
            {t("hero_headline_1")}{" "}
            <span className="text-brand animate-gradient-shift">{t("hero_headline_2")}</span>
          </h1>

          <p className={`mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base lg:text-lg ${lang === "mr" ? "font-devanagari" : ""}`}>
            {t("hero_sub")}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <button
              onClick={() => onDownload("android")}
              className="group inline-flex items-center gap-2 rounded-2xl bg-brand px-5 py-3.5 text-sm font-semibold text-brand-foreground shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-[1.02] animate-glow-pulse sm:gap-3 sm:px-6 sm:py-4 sm:text-base"
            >
              <Smartphone className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
              {t("hero_android")}
            </button>
            <button
              onClick={() => onDownload("ios")}
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card/80 backdrop-blur px-4 py-3.5 text-sm font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-brand/40 sm:px-5 sm:py-4 sm:text-base"
            >
              <Apple className="h-4 w-4 sm:h-5 sm:w-5" />
              {t("hero_ios")}
            </button>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {t("hero_version")}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground sm:mt-8 sm:gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-success" /> {t("hero_verified")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-4 w-4 text-success" /> {t("hero_no_fees")}
            </span>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[240px] items-center justify-center animate-slide-right sm:max-w-xs lg:max-w-[400px]">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-brand opacity-25 blur-3xl animate-blob animate-morph" />
          <span className="absolute inset-12 -z-10 rounded-full border-2 border-brand/30 animate-pulse-ring" />
          <span className="absolute inset-16 -z-10 rounded-full border-2 border-success/30 animate-pulse-ring" style={{ animationDelay: "1.2s" }} />
          <img
            src={phoneMockup}
            alt="MealMitra app dashboard showing today's meal, leave calendar, and monthly bill"
            width={900}
            height={1200}
            className="animate-float w-full h-auto object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

/* ─── ScrollVelocity Strip ───────────────────────────────────── */
function VelocityStrip() {
  const { t } = useLanguage();
  const items = [
    t("strip_item1"),
    t("strip_item2"),
    t("strip_item3"),
    t("strip_item4"),
    t("strip_item5"),
    t("strip_item6"),
  ];
  const text = items.map((item) => `✦ ${item}`).join("   ");
  return (
    <div className="relative overflow-hidden border-y border-border/60 bg-surface py-4">
      <ScrollVelocity
        texts={[text, text]}
        velocity={8}
        className="text-sm font-semibold text-muted-foreground"
      />
    </div>
  );
}

/* ─── Section Heading ────────────────────────────────────────── */
function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  const { lang } = useLanguage();
  return (
    <div className="mx-auto max-w-2xl scroll-reveal text-center">
      <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
        {eyebrow}
      </span>
      <h2 className={`mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl ${lang === "mr" ? "font-devanagari" : ""}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base text-muted-foreground sm:text-lg ${lang === "mr" ? "font-devanagari" : ""}`}>{subtitle}</p>
      )}
    </div>
  );
}

/* ─── Problem ────────────────────────────────────────────────── */
function Problem() {
  const { t, lang } = useLanguage();
  const customer = [
    { icon: UtensilsCrossed, text: t("problem_c1") },
    { icon: Receipt, text: t("problem_c2") },
    { icon: MessageCircleOff, text: t("problem_c3") },
  ];
  const kitchen = [
    { icon: NotebookPen, text: t("problem_k1") },
    { icon: ClipboardX, text: t("problem_k2") },
    { icon: AlertTriangle, text: t("problem_k3") },
  ];

  return (
    <section id="problem" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-0 w-1/2 overflow-hidden">
        <img src={tiffinDelivery} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-20 animate-ken-burns" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/70 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("problem_eyebrow")}
          title={t("problem_title")}
          subtitle={t("problem_subtitle")}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {[
            { title: t("problem_for_customers"), items: customer, accent: "bg-brand/10 text-brand" },
            { title: t("problem_for_kitchens"), items: kitchen, accent: "bg-success/10 text-success" },
          ].map((card, ci) => (
            <div
              key={card.title}
              className="shimmer-card scroll-reveal rounded-3xl border border-border bg-card/90 backdrop-blur p-8 shadow-soft transition duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-glow"
              style={{ transitionDelay: `${ci * 120}ms` }}
            >
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${card.accent} ${lang === "mr" ? "font-devanagari" : ""}`}>
                {card.title}
              </span>
              <ul className="mt-6 space-y-5">
                {card.items.map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 animate-gentle-bob place-items-center rounded-2xl bg-muted text-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className={`pt-2 text-sm leading-relaxed text-muted-foreground sm:text-base ${lang === "mr" ? "font-devanagari" : ""}`}>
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

/* ─── Showcase ───────────────────────────────────────────────── */
function Showcase() {
  const { t, lang } = useLanguage();
  const cards = [
    { src: tiffinPacking, title: t("showcase_card1_title"), body: t("showcase_card1_body") },
    { src: tiffinDelivery, title: t("showcase_card2_title"), body: t("showcase_card2_body") },
  ];

  return (
    <section className="relative bg-surface py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {cards.map((c, i) => (
          <div
            key={c.title}
            className="group relative overflow-hidden rounded-3xl shadow-soft scroll-reveal"
            style={{ transitionDelay: `${i * 150}ms` }}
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
              <h3 className={`font-display text-xl font-bold text-white sm:text-2xl ${lang === "mr" ? "font-devanagari" : ""}`}>{c.title}</h3>
              <p className={`mt-1 text-sm text-white/85 ${lang === "mr" ? "font-devanagari" : ""}`}>{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Solution ───────────────────────────────────────────────── */
function Solution() {
  const { t, lang } = useLanguage();
  const features = [
    {
      icon: CalendarCheck,
      title: t("feature1_title"),
      body: t("feature1_body"),
    },
    {
      icon: Receipt,
      title: t("feature2_title"),
      body: t("feature2_body"),
    },
    {
      icon: Megaphone,
      title: t("feature3_title"),
      body: t("feature3_body"),
    },
  ];

  return (
    <section id="solution" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("solution_eyebrow")}
          title={t("solution_title")}
          subtitle={t("solution_subtitle")}
        />

        <ScrollStack className="mt-2" rotationAmount={0.35} blurAmount={0.4}>
          {features.map(({ icon: Icon, title, body }, i) => (
            <ScrollStackItem
              key={title}
              itemClassName="shimmer-card group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-glow"
            >
              <div className="mb-6 grid h-14 w-14 animate-gentle-bob place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-soft transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 animate-gradient-shift">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className={`font-display text-xl font-bold text-foreground ${lang === "mr" ? "font-devanagari" : ""}`}>
                {title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base ${lang === "mr" ? "font-devanagari" : ""}`}>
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

/* ─── Install Close Icon ─────────────────────────────────────── */
function InstallCloseIcon() {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.05 } }}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className="h-4 w-4 text-foreground"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
}

/* ─── Install Expandable Cards ───────────────────────────────── */
function InstallCards() {
  const { t, lang } = useLanguage();
  const id = useId();
  type StepCard = { num: string; icon: React.ElementType; title: string; description: string; detail: () => React.ReactNode; gradient: string; };
  const [active, setActive] = useState<StepCard | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  useOutsideClick(cardRef, () => setActive(null));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    if (active) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active]);

  const steps: StepCard[] = [
    {
      num: "01",
      icon: Download,
      title: t("step1_title"),
      description: lang === "mr" ? "डाउनलोड बटण दाबा" : "Tap the download button",
      gradient: "from-brand/20 to-brand/5",
      detail: () => (
        <div className={`space-y-3 text-sm leading-relaxed text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}>
          <p>{t("step1_body")}</p>
          <ul className="mt-3 space-y-2">
            {(lang === "mr"
              ? ["बटणावर टॅप करा", "इन्स्टॉलर आपोआप सेव्ह होईल", "फाइल सुरक्षित आहे"]
              : ["Tap the big Download button above", "The installer (.apk) saves to your Downloads", "File is verified and safe to install"]
            ).map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      num: "02",
      icon: MousePointerClick,
      title: t("step2_title"),
      description: lang === "mr" ? "Downloads मध्ये MealMitra शोधा" : "Find MealMitra in Downloads",
      gradient: "from-success/20 to-success/5",
      detail: () => (
        <div className={`space-y-3 text-sm leading-relaxed text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}>
          <p>{t("step2_body")}</p>
          <ul className="mt-3 space-y-2">
            {(lang === "mr"
              ? ["Downloads फोल्डर उघडा", "MealMitra.apk वर टॅप करा", "'Open' निवडा"]
              : ["Open your Downloads folder", "Tap on MealMitra.apk", "Select 'Open' when prompted"]
            ).map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      num: "03",
      icon: Settings,
      title: t("step3_title"),
      description: lang === "mr" ? "एकदा परवानगी द्या, नेहमीसाठी" : "One-time permission, done forever",
      gradient: "from-chart-1/20 to-chart-1/5",
      detail: () => (
        <div className={`space-y-3 text-sm leading-relaxed text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}>
          <p>{t("step3_body")}</p>
          <ul className="mt-3 space-y-2">
            {(lang === "mr"
              ? ["'Settings' वर टॅप करा", "'Unknown Sources' सक्षम करा", "परत या आणि Install टॅप करा"]
              : ["Tap 'Settings' when Android asks", "Toggle on 'Install unknown apps'", "Return and tap Install — you're done!"]
            ).map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-chart-1" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ];

  return (
    <>
      {/* Expanded overlay */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Expanded card */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-50 grid place-items-center px-4">
            <motion.button
              key={`close-btn-${active.num}-${id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              onClick={() => setActive(null)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-card shadow-soft lg:hidden"
            >
              <InstallCloseIcon />
            </motion.button>

            <motion.div
              layoutId={`install-card-${active.num}-${id}`}
              ref={cardRef}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card shadow-glow"
            >
              {/* Banner */}
              <motion.div
                layoutId={`install-banner-${active.num}-${id}`}
                className={`relative flex h-44 items-end bg-gradient-to-br ${active.gradient} p-6`}
              >
                <button
                  onClick={() => setActive(null)}
                  className="absolute right-4 top-4 hidden h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur lg:flex"
                >
                  <InstallCloseIcon />
                </button>
                <motion.span
                  layoutId={`install-num-${active.num}-${id}`}
                  className="font-display text-6xl font-extrabold text-brand/20"
                >
                  {active.num}
                </motion.span>
                <motion.span
                  layoutId={`install-icon-${active.num}-${id}`}
                  className="absolute right-6 top-1/2 -translate-y-1/2 grid h-16 w-16 place-items-center rounded-2xl bg-background/70 backdrop-blur shadow-soft"
                >
                  <active.icon className="h-7 w-7 text-brand" />
                </motion.span>
              </motion.div>

              {/* Body */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <motion.h3
                      layoutId={`install-title-${active.num}-${id}`}
                      className={`font-display text-xl font-bold text-foreground ${lang === "mr" ? "font-devanagari" : ""}`}
                    >
                      {active.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`install-desc-${active.num}-${id}`}
                      className={`mt-1 text-sm text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}
                    >
                      {active.description}
                    </motion.p>
                  </div>
                </div>
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4"
                >
                  {active.detail()}
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Card list */}
      <ul className="mt-14 max-w-2xl mx-auto w-full space-y-3 scroll-reveal">
        {steps.map((step) => (
          <motion.li
            layoutId={`install-card-${step.num}-${id}`}
            key={`install-card-${step.num}-${id}`}
            onClick={() => setActive(step)}
          className="shimmer-card flex cursor-pointer items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft transition duration-300 hover:border-brand/30 hover:shadow-glow"
          >
            {/* Left: icon + text */}
            <div className="flex flex-1 items-center gap-3 sm:gap-4">
              <motion.div
                layoutId={`install-banner-${step.num}-${id}`}
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${step.gradient} relative`}
              >
                <motion.span
                  layoutId={`install-num-${step.num}-${id}`}
                  className="absolute -top-2 -left-2 font-display text-sm font-extrabold text-brand/50"
                >
                  {step.num}
                </motion.span>
                <motion.span layoutId={`install-icon-${step.num}-${id}`}>
                  <step.icon className="h-6 w-6 text-brand" />
                </motion.span>
              </motion.div>
              <div>
                <motion.h3
                  layoutId={`install-title-${step.num}-${id}`}
                  className={`font-display font-bold text-foreground ${lang === "mr" ? "font-devanagari" : ""}`}
                >
                  {step.title}
                </motion.h3>
                <motion.p
                  layoutId={`install-desc-${step.num}-${id}`}
                  className={`text-sm text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}
                >
                  {step.description}
                </motion.p>
              </div>
            </div>

            {/* Right: CTA chip */}
            <motion.button
              className="ml-auto shrink-0 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-brand hover:bg-brand hover:text-brand-foreground sm:px-4 sm:py-2 sm:text-sm"
            >
              {lang === "mr" ? "अधिक पाहा" : "See details"}
            </motion.button>
          </motion.li>
        ))}
      </ul>
    </>
  );
}

/* ─── Install ────────────────────────────────────────────────── */
function Install({ onDownload }: { onDownload: (p: Platform) => void }) {
  const { t, lang } = useLanguage();

  return (
    <section id="install" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t("install_eyebrow")}
          title={t("install_title")}
          subtitle={t("install_subtitle")}
        />

        <InstallCards />

        <div className="mt-10 scroll-reveal rounded-3xl border border-brand/20 bg-gradient-brand p-8 text-center shadow-glow transition duration-500 hover:-translate-y-1 hover:scale-[1.01] animate-gradient-shift sm:p-10">
          <h3 className={`font-display text-2xl font-extrabold text-brand-foreground sm:text-3xl ${lang === "mr" ? "font-devanagari" : ""}`}>
            {t("cta_title")}
          </h3>
          <p className={`mx-auto mt-3 max-w-lg text-sm text-brand-foreground/85 sm:text-base ${lang === "mr" ? "font-devanagari" : ""}`}>
            {t("cta_sub")}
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

/* ─── Footer ─────────────────────────────────────────────────── */
function Footer() {
  const { t, lang } = useLanguage();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
        <Logo size="sm" />
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#" className={`transition hover:text-brand ${lang === "mr" ? "font-devanagari" : ""}`}>{t("footer_privacy")}</a>
          <a href="#" className={`transition hover:text-brand ${lang === "mr" ? "font-devanagari" : ""}`}>{t("footer_terms")}</a>
        </nav>
      </div>
      <div className={`border-t border-border/60 py-4 text-center text-xs text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}>
        {t("footer_copy")}
      </div>
    </footer>
  );
}

/* ─── Coming Soon Modal ──────────────────────────────────────── */
function ComingSoonModal({
  platform,
  onClose,
}: {
  platform: Platform;
  onClose: () => void;
}) {
  const { t, lang } = useLanguage();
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
  const label = isIos ? t("modal_title_ios") : t("modal_title_android");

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
        <div className="relative h-32 overflow-hidden bg-gradient-brand animate-gradient-shift">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-brand-foreground/15 blur-2xl" />
          <div className="absolute -bottom-8 -right-4 h-28 w-28 rounded-full bg-success/40 blur-2xl" />
          <div className="relative flex h-full items-center justify-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-foreground/15 backdrop-blur animate-gentle-bob">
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
          <span className={`inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success ${lang === "mr" ? "font-devanagari" : ""}`}>
            <Clock className="h-3.5 w-3.5" />
            {t("modal_coming_soon")}
          </span>
          <h3 className={`mt-4 font-display text-2xl font-extrabold text-foreground sm:text-3xl ${lang === "mr" ? "font-devanagari" : ""}`}>
            {label}
          </h3>
          <p className={`mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base ${lang === "mr" ? "font-devanagari" : ""}`}>
            {t("modal_body")}
          </p>

          <div className={`mt-6 flex items-center justify-center gap-2 rounded-2xl border border-border bg-muted/60 px-4 py-3 text-xs font-medium text-muted-foreground ${lang === "mr" ? "font-devanagari" : ""}`}>
            <Sparkles className="h-4 w-4 text-brand" />
            {t("modal_note")}
          </div>

          <button
            onClick={onClose}
            className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow ${lang === "mr" ? "font-devanagari" : ""}`}
          >
            {t("modal_cta")}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── ScrollReveal init ──────────────────────────────────────── */
function ScrollRevealInit() {
  useScrollReveal();
  return null;
}

/* ─── Landing (inner) ────────────────────────────────────────── */
function Landing() {
  const [modal, setModal] = useState<Platform | null>(null);
  const open = (p: Platform) => {
    if (p === "android") {
      const a = document.createElement("a");
      a.href = "/app-release.apk";
      a.download = "MealMitra.apk";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      setModal(p);
    }
  };
  const close = () => setModal(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollRevealInit />
      <Navbar onDownload={open} />
      <main>
        <Hero onDownload={open} />
        <VelocityStrip />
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

/* ─── Root wrapper with provider ────────────────────────────── */
function LandingWrapper() {
  return (
    <LanguageProvider>
      <Landing />
    </LanguageProvider>
  );
}
