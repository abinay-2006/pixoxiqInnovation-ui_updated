import { useId, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import {
  Download,
  QrCode,
  Share2,
  Award,
  BookOpen,
  Check,
  Clock,
  Facebook,
  FileText,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Github,
  AtSign,
  Music2,
  Pin,
  Ghost,
  Palette,
  Dribbble,
  PenLine,
  Forward,
  Globe,
  Home,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCertificates, useEmployeeCard, useVisitingCard } from "@/hooks/use-site-content";
import NotFound from "./NotFound";
import type { ApiVisitingCard } from "@/lib/api";
import { onImgError, safeImageUrl } from "@/lib/media";

// Card details and profile picture are managed from the admin panel (Visiting Card section).
// This is used only if the backend is unreachable.
const FALLBACK_CARD: ApiVisitingCard = {
  name: "Muhammed Musthafa",
  designation: "Founder & CEO",
  company: "Pixoxiq Innovations Pvt. Ltd.",
  email: "info@pixoxiq.com",
  phone: "+91 73564 36944",
  website: "https://www.pixoxiq.com",
  location: "",
  locationUrl:
    "https://www.google.com/maps/place/pixoxiq+Innovations+Pvt+Ltd/@10.7743138,76.043856,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba7b93e5bf1d0af:0xa9a89e70c7111abe!8m2!3d10.7743138!4d76.043856!16s%2Fg%2F11wqy_kk2b",
  workingHours: "Mon - Sat: 09.00am - 06.00pm",
  documents: [],
  socials: {
    instagram: "https://www.instagram.com/pixoxiq__/",
    linkedin: "https://www.linkedin.com/company/pixoxiq-innovations-pvt-ltd/home/",
  },
};

// Company theme colour (--primary in index.css)
const ACCENT = "hsl(var(--primary))";
const ON_ACCENT = "hsl(var(--primary-foreground))";
const PAGE_BG = "#161616";
const PANEL_BG = "#222222";
const BUBBLE_BG = "#333333";

// iPadOS reports itself as "Macintosh", so also check for touch support.
const isMobile = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

// mailto: does nothing on desktops without a mail client, so open Gmail compose.
const openWebmail = (email: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
  if (isMobile()) return;
  e.preventDefault();
  window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
    "_blank",
    "noopener,noreferrer"
  );
};

const hostOf = (url: string) => url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
const digits = (value: string) => value.replace(/[^\d+]/g, "");
// wa.me wants the full international number without "+" or spaces
const waNumber = (value: string) => value.replace(/\D/g, "");
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const escapeVcf = (value: string) => value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

const downloadVcard = (card: ApiVisitingCard) => {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVcf(card.name)}`,
    `N:${escapeVcf(card.name)};;;;`,
    card.company && `ORG:${escapeVcf(card.company)}`,
    card.designation && `TITLE:${escapeVcf(card.designation)}`,
    card.phone && `TEL;TYPE=CELL:${digits(card.phone)}`,
    card.email && `EMAIL;TYPE=WORK:${card.email}`,
    card.website && `URL:${card.website}`,
    card.location && `ADR;TYPE=WORK:;;${escapeVcf(card.location)};;;;`,
    "END:VCARD",
  ].filter(Boolean);

  const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${card.name.replace(/[^\w ]+/g, "").trim() || "contact"}.vcf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

type LinkRow = {
  icon: LucideIcon;
  text: string;
  href?: string;
  ext?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

const Panel = ({ className = "", children }: { className?: string; children: React.ReactNode }) => (
  <div className={`rounded-3xl ${className}`} style={{ backgroundColor: PANEL_BG }}>
    {children}
  </div>
);

const IconBubble = ({ icon: Icon, className = "h-12 w-12" }: { icon: LucideIcon; className?: string }) => (
  <span
    className={`${className} flex shrink-0 items-center justify-center rounded-full`}
    style={{ backgroundColor: BUBBLE_BG }}
  >
    <Icon className="h-[46%] w-[46%]" style={{ color: ACCENT }} strokeWidth={2.2} />
  </span>
);

const ProfileCard = ({ card }: { card: ApiVisitingCard }) => {
  const photo = safeImageUrl(card.photoUrl);
  return (
  <Panel className="flex min-w-0 flex-col items-center px-4 pb-7 pt-7 text-center sm:px-6 sm:pb-8 sm:pt-8">
    <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white min-[380px]:h-36 min-[380px]:w-36 sm:h-40 sm:w-40">
      {photo ? (
        <img src={photo} alt={card.name} onError={onImgError} className="h-full w-full object-cover" />
      ) : (
        <UserRound className="h-16 w-16 text-black/30" />
      )}
    </div>
    <h1
      className="mt-5 max-w-full text-xl font-bold leading-tight [overflow-wrap:anywhere] min-[380px]:text-2xl sm:mt-6 sm:text-3xl"
      style={{ color: ACCENT }}
    >
      {card.name}
    </h1>
    {card.designation && (
      <p className="mt-2 max-w-full text-base font-semibold text-white [overflow-wrap:anywhere] sm:text-lg">{card.designation}</p>
    )}
    {card.company && <p className="mt-1 max-w-full text-sm text-white/90 [overflow-wrap:anywhere] sm:text-base">{card.company}</p>}
  </Panel>
  );
};

const QuickActions = ({ card }: { card: ApiVisitingCard }) => {
  const whatsapp = waNumber(card.whatsapp || card.phone);
  const actions = [
    card.phone && { icon: Phone, text: "Call", href: `tel:${digits(card.phone)}` },
    whatsapp && { icon: MessageCircle, text: "Whatsapp", href: `https://wa.me/${whatsapp}`, ext: true },
    card.email && { icon: Mail, text: "Mail Us", href: `mailto:${card.email}`, onClick: openWebmail(card.email) },
    card.website && { icon: Globe, text: "Website", href: card.website, ext: true },
    card.locationUrl && { icon: MapPin, text: "Location", href: card.locationUrl, ext: true },
  ].filter(Boolean) as LinkRow[];

  if (!actions.length) return null;

  return (
    <Panel className="px-2 py-4 sm:px-4 sm:py-5">
      <nav
        aria-label="Quick contact"
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${actions.length}, minmax(0, 1fr))` }}
      >
        {actions.map((action) => (
          <a
            key={action.text}
            href={action.href}
            onClick={action.onClick}
            {...(action.ext ? external : {})}
            className="group flex min-w-0 flex-col items-center gap-1.5 rounded-xl py-1 outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:gap-2"
          >
            <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
              <IconBubble icon={action.icon} className="h-10 w-10 min-[380px]:h-12 min-[380px]:w-12 sm:h-14 sm:w-14" />
            </span>
            <span className="max-w-full truncate text-[10px] font-semibold text-white min-[380px]:text-[11px] sm:text-xs">
              {action.text}
            </span>
          </a>
        ))}
      </nav>
    </Panel>
  );
};

const ContactButtons = ({ card }: { card: ApiVisitingCard }) => {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const data = { title: `${card.name} | ${card.company}`, url: window.location.href };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(data.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // user cancelled the share sheet
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      <button
        type="button"
        onClick={() => downloadVcard(card)}
        className="min-w-0 truncate rounded-full px-2 py-3.5 text-xs font-bold uppercase transition hover:brightness-110 sm:text-sm sm:tracking-wide"
        style={{ backgroundColor: ACCENT, color: ON_ACCENT }}
      >
        Save Contact
      </button>
      <button
        type="button"
        onClick={share}
        className="flex min-w-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 px-2 py-3 text-xs font-bold uppercase text-white transition hover:bg-white/5 sm:text-sm sm:tracking-wide"
        style={{ borderColor: ACCENT }}
      >
        {copied ? "Link copied" : "Share"}
        {copied ? <Check className="h-4 w-4" /> : <Forward className="h-4 w-4" />}
      </button>
    </div>
  );
};

// Visitor types their name and phone; WhatsApp opens on their device with the details
// pre-filled, addressed to the company WhatsApp number set in the admin panel.
const ShareYourCard = ({ card }: { card: ApiVisitingCard }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const id = useId();
  const companyNumber = waNumber(card.whatsapp || card.phone);

  if (!companyNumber) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (!cleanName) return setError("Please enter your name.");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) return setError("Please enter a valid phone number.");
    setError("");

    const message = [
      `Hi ${card.name},`,
      `I visited your digital visiting card. Here are my details:`,
      `Name: ${cleanName}`,
      `Phone: ${phone.trim()}`,
    ].join("\n");
    window.open(`https://wa.me/${companyNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "block w-full min-w-0 rounded-full border border-white/10 bg-[#2b2b2b] px-5 py-3 text-base text-white placeholder:text-white/40 outline-none transition focus:border-primary sm:text-sm";

  return (
    <Panel className="p-4 sm:p-6">
      <h2 className="text-lg font-bold" style={{ color: ACCENT }}>
        Share your card
      </h2>
      <p className="mt-1 text-sm text-white/60">Send us your details on WhatsApp.</p>
      <form onSubmit={submit} noValidate className="mt-4 space-y-3">
        <label className="sr-only" htmlFor={`${id}-name`}>
          Your name
        </label>
        <input
          id={`${id}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          maxLength={80}
          className={inputClass}
        />
        <label className="sr-only" htmlFor={`${id}-phone`}>
          Your phone number
        </label>
        <input
          id={`${id}-phone`}
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Your phone number"
          autoComplete="tel"
          maxLength={20}
          className={inputClass}
        />
        {error && (
          <p role="alert" className="px-2 text-sm text-red-400">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full px-3 py-3.5 text-xs font-bold uppercase transition hover:brightness-110 sm:text-sm sm:tracking-wide"
          style={{ backgroundColor: ACCENT, color: ON_ACCENT }}
        >
          <Send className="h-4 w-4" /> Send on WhatsApp
        </button>
      </form>
    </Panel>
  );
};

const SOCIALS = [
  { key: "instagram", label: "Instagram", icon: Instagram },
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
  { key: "twitter", label: "X (Twitter)", icon: Twitter },
  { key: "youtube", label: "YouTube", icon: Youtube },
] as const;

// Links are set in the admin panel; empty ones are hidden
const PERSONAL_SOCIALS = [
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "instagram", label: "Instagram", icon: Instagram },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin },
  { key: "twitter", label: "X (Twitter)", icon: Twitter },
  { key: "github", label: "GitHub", icon: Github },
  { key: "youtube", label: "YouTube", icon: Youtube },
  { key: "threads", label: "Threads", icon: AtSign },
  { key: "telegram", label: "Telegram", icon: Send },
  { key: "tiktok", label: "TikTok", icon: Music2 },
  { key: "pinterest", label: "Pinterest", icon: Pin },
  { key: "snapchat", label: "Snapchat", icon: Ghost },
  { key: "behance", label: "Behance", icon: Palette },
  { key: "dribbble", label: "Dribbble", icon: Dribbble },
  { key: "medium", label: "Medium", icon: PenLine },
  { key: "portfolio", label: "Portfolio / Website", icon: Globe },
] as const;

// "Follow us" (company) and "Follow me" (personal) rows; each hides itself when it has no links
const SocialLinks = ({ card }: { card: ApiVisitingCard }) => (
  <>
    <SocialRow title="Follow us" items={SOCIALS} urls={card.socials} />
    <SocialRow title="Follow me" items={PERSONAL_SOCIALS} urls={card.personalSocials} />
  </>
);

const SocialRow = ({
  title,
  items,
  urls,
}: {
  title: string;
  items: readonly { key: string; label: string; icon: LucideIcon }[];
  urls?: Partial<Record<string, string>>;
}) => {
  const links = items.filter((s) => urls?.[s.key]);
  if (!links.length) return null;

  return (
    <Panel className="px-4 py-4 sm:px-5">
      <p className="mb-3 text-center text-sm font-semibold text-white/80">{title}</p>
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {links.map((s) => (
          <li key={s.key}>
            <a
              href={urls![s.key]}
              {...external}
              aria-label={s.label}
              title={s.label}
              className="block rounded-full outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <IconBubble icon={s.icon} className="h-11 w-11 sm:h-12 sm:w-12" />
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  );
};

const RowList =({ rows }: { rows: LinkRow[] }) => (
  <ul className="space-y-2">
    {rows.map((row) => {
      const content = (
        <>
          <IconBubble icon={row.icon} className="h-11 w-11" />
          <span className="min-w-0 text-sm font-semibold text-white [overflow-wrap:anywhere] min-[380px]:text-base">{row.text}</span>
        </>
      );
      return (
        <li key={row.text}>
          {row.href ? (
            <a
              href={row.href}
              onClick={row.onClick}
              {...(row.ext ? external : {})}
              className="flex items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-white/5 sm:gap-4"
            >
              {content}
            </a>
          ) : (
            <div className="flex items-center gap-3 px-2 py-2 sm:gap-4">{content}</div>
          )}
        </li>
      );
    })}
  </ul>
);

const ContactDetails = ({ card }: { card: ApiVisitingCard }) => (
  <RowList
    rows={
      [
        card.phone && { icon: Phone, text: card.phone, href: `tel:${digits(card.phone)}` },
        card.email && { icon: Mail, text: card.email, href: `mailto:${card.email}`, onClick: openWebmail(card.email) },
        card.website && { icon: Globe, text: hostOf(card.website), href: card.website, ext: true },
        card.workingHours && { icon: Clock, text: card.workingHours },
        card.location && { icon: MapPin, text: card.location, href: card.locationUrl || undefined, ext: true },
      ].filter(Boolean) as LinkRow[]
    }
  />
);

const EmptyNote = ({ children }: { children: React.ReactNode }) => (
  <Panel className="p-6">
    <p className="text-white/60">{children}</p>
  </Panel>
);

const AboutTab = ({ card }: { card: ApiVisitingCard }) => (
  <Panel className="p-6">
    <h2 className="mb-3 text-lg font-bold" style={{ color: ACCENT }}>
      About Us
    </h2>
    <p className="whitespace-pre-line leading-relaxed text-white/80">{card.about || "No details added yet."}</p>
  </Panel>
);

// Uses the certificates managed in the admin panel's Certificates section
const CertificationsTab = () => {
  const { data, isLoading } = useCertificates();

  if (isLoading) return <div className="h-40 animate-pulse rounded-3xl bg-white/5" />;
  if (!data?.length) return <EmptyNote>No certifications yet.</EmptyNote>;

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {data.map((cert) => {
        const imageUrl = safeImageUrl(cert.imageUrl);
        const isImage = imageUrl && !/\.pdf($|\?)/i.test(imageUrl);
        const href = cert.credentialUrl || imageUrl || undefined;
        const body = (
          <>
            {isImage ? (
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                <img src={imageUrl} alt={cert.title} onError={onImgError} className="h-full w-full object-contain p-3" />
              </div>
            ) : (
              <IconBubble icon={Award} className="h-12 w-12" />
            )}
            <div className="min-w-0">
              <p className="break-words font-semibold text-white">{cert.title}</p>
              {(cert.subtitle || cert.issuer) && (
                <p className="mt-0.5 break-words text-sm text-white/60">{cert.subtitle || cert.issuer}</p>
              )}
            </div>
          </>
        );
        const cls = "flex h-full flex-col gap-3 rounded-3xl p-4";
        return (
          <li key={cert.id}>
            {href ? (
              <a href={href} {...external} className={`${cls} transition-colors hover:bg-[#2a2a2a]`} style={{ backgroundColor: PANEL_BG }}>
                {body}
              </a>
            ) : (
              <div className={cls} style={{ backgroundColor: PANEL_BG }}>
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

const BrochureTab = ({ card }: { card: ApiVisitingCard }) =>
  card.documents?.length ? (
    <Panel className="p-3">
      <RowList rows={card.documents.map((doc) => ({ icon: FileText, text: doc.title, href: doc.url, ext: true }))} />
    </Panel>
  ) : (
    <EmptyNote>No brochure added yet.</EmptyNote>
  );

const TABS = [
  { key: "home", label: "Home", icon: Home },
  { key: "about", label: "About Us", icon: Info },
  { key: "certifications", label: "Certifications", icon: Award },
  { key: "brochure", label: "Brochure", icon: BookOpen },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const SectionTabs = ({ card }: { card: ApiVisitingCard }) => {
  const [tab, setTab] = useState<TabKey>("home");
  // Employee cards have no Brochure tab
  const tabs = card.isEmployee ? TABS.filter((t) => t.key !== "brochure") : TABS;

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Visiting card sections"
        className="-mx-4 flex gap-2.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:justify-start"
      >
        {tabs.map((t) => {
          const selected = t.key === tab;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`tab-${t.key}`}
              aria-selected={selected}
              onClick={() => setTab(t.key)}
              className="flex shrink-0 items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-semibold transition-colors sm:text-sm"
              style={{
                borderColor: ACCENT,
                backgroundColor: selected ? ACCENT : "transparent",
                color: selected ? ON_ACCENT : "#fff",
              }}
            >
              <t.icon className="h-4 w-4" style={{ color: selected ? ON_ACCENT : ACCENT }} />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab !== "home" && (
        <div role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {tab === "about" && <AboutTab card={card} />}
          {tab === "certifications" && <CertificationsTab />}
          {tab === "brochure" && <BrochureTab card={card} />}
        </div>
      )}
    </div>
  );
};

// QR link is set in the admin panel; falls back to this page's own address
const QrShare = ({ card }: { card: ApiVisitingCard }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [note, setNote] = useState("");
  // QR link is set in the admin panel; an employee card falls back to its own address
  const ownUrl = card.isEmployee ? `${window.location.origin}${window.location.pathname}` : `${window.location.origin}/visiting-card`;
  const url = card.qrUrl || ownUrl;
  const fileName = `${card.name.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "visiting-card"}-qr.png`;

  const flash = (text: string) => {
    setNote(text);
    setTimeout(() => setNote(""), 2500);
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const share = async () => {
    const title = `${card.name} | ${card.company}`;
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvasRef.current ? canvasRef.current.toBlob(resolve, "image/png") : resolve(null)
      );
      const file = blob && new File([blob], fileName, { type: "image/png" });
      if (file && navigator.canShare?.({ files: [file] })) {
        return await navigator.share({ files: [file], title, text: `${title}\n${url}` });
      }
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      flash("Link copied. Use Download to share the QR image.");
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") flash("Sharing is not available here. Use Download instead.");
    }
  };

  return (
    <Dialog>
      <DialogTrigger
        aria-label="Show QR code"
        title="QR code"
        className="flex h-10 w-10 items-center justify-center rounded-full outline-none transition hover:brightness-125 focus-visible:ring-2 focus-visible:ring-white/40 sm:h-11 sm:w-11"
        style={{ backgroundColor: BUBBLE_BG }}
      >
        <QrCode className="h-5 w-5" style={{ color: ACCENT }} />
      </DialogTrigger>
      <DialogContent
        className="w-[calc(100%-2rem)] max-w-sm rounded-3xl border-white/10 p-6 text-white"
        style={{ backgroundColor: PANEL_BG, fontFamily: "Poppins, sans-serif" }}
      >
        <div className="text-center">
          <DialogTitle className="text-lg font-bold" style={{ color: ACCENT }}>
            Scan to view my card
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-white/60">
            {card.name}
            {card.designation && ` · ${card.designation}`}
          </DialogDescription>
        </div>

        <div className="mx-auto w-full max-w-[260px] rounded-2xl bg-white p-3">
          <QRCodeCanvas
            ref={canvasRef}
            value={url}
            size={600}
            level="M"
            marginSize={2}
            bgColor="#ffffff"
            fgColor="#000000"
            className="block h-auto w-full"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
        <p className="break-all text-center text-xs text-white/50">{url}</p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={download}
            className="flex items-center justify-center gap-2 rounded-full py-3 text-xs font-bold uppercase transition hover:brightness-110 sm:text-sm"
            style={{ backgroundColor: ACCENT, color: ON_ACCENT }}
          >
            <Download className="h-4 w-4" /> Download
          </button>
          <button
            type="button"
            onClick={share}
            className="flex items-center justify-center gap-2 rounded-full border-2 py-2.5 text-xs font-bold uppercase text-white transition hover:bg-white/5 sm:text-sm"
            style={{ borderColor: ACCENT }}
          >
            <Share2 className="h-4 w-4" /> Share
          </button>
        </div>
        {note && (
          <p role="status" className="text-center text-xs text-white/70">
            {note}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
};

const VisitingCard = () => {
  const { slug } = useParams();
  const company = useVisitingCard();
  const employee = useEmployeeCard(slug);
  const { data, isError } = slug ? employee : company;
  // Company card falls back to the built-in details; an unknown employee path is a 404
  if (slug && isError) return <NotFound />;
  const card = data ?? (isError ? FALLBACK_CARD : null);

  return (
    <div className="min-h-screen overflow-x-hidden text-white" style={{ backgroundColor: PAGE_BG, fontFamily: "Poppins, sans-serif" }}>
      <header className="relative mx-auto flex max-w-6xl items-center justify-center px-4 pb-2 pt-6 lg:px-8 lg:pt-8">
        <Link to="/" aria-label="Pixoxiq Innovations home">
          <img src={logo} alt="Pixoxiq Innovations" className="h-10 w-auto sm:h-12" />
        </Link>
        {card && (
          <div className="absolute right-4 top-1/2 mt-2 -translate-y-1/2 lg:right-8 lg:mt-3">
            <QrShare card={card} />
          </div>
        )}
      </header>

      {/* Mobile/tablet: single column like the phone design. Desktop (lg+): two columns. */}
      <main className="mx-auto w-full max-w-md px-4 pb-12 pt-4 sm:max-w-lg md:max-w-xl lg:max-w-6xl lg:px-8 lg:pt-8">
        {!card ? (
          <div className="grid gap-6 lg:grid-cols-[400px_1fr]" aria-label="Loading visiting card">
            <div className="h-80 animate-pulse rounded-3xl bg-white/5" />
            <div className="h-80 animate-pulse rounded-3xl bg-white/5" />
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[420px_minmax(0,1fr)]">
            <div className="min-w-0 space-y-5 lg:sticky lg:top-8">
              <ProfileCard card={card} />
              <QuickActions card={card} />
              <ContactButtons card={card} />
            </div>

            <div className="min-w-0 space-y-5">
              <Panel className="p-2 lg:p-6">
                <h2 className="hidden px-2 pb-3 text-lg font-bold lg:block" style={{ color: ACCENT }}>
                  Contact details
                </h2>
                <ContactDetails card={card} />
              </Panel>
              <SectionTabs card={card} />
              <ShareYourCard card={card} />
              <SocialLinks card={card} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default VisitingCard;
