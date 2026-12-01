import {
  CalendarDays,
  ChevronDown,
  CreditCard,
  Download,
  FileText,
  MessageSquare,
  Upload,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { portal } from "@/content/portal";
import { ClientFileDrop } from "./ClientFileDrop";

const { dashboard } = portal;
const [overview, documents, invoices, messages, settings] = dashboard.nav;
const navItems = [
  { label: overview, href: "#overview" },
  { label: documents, href: "#documents" },
  { label: invoices, href: "#invoices" },
  { label: messages, href: "#messages" },
];

function UnavailableButton({
  label,
  note,
  id,
}: {
  label: string;
  note: string;
  id: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      aria-describedby={id}
      tabIndex={0}
      className="group relative inline-flex w-fit rounded-full"
    >
      <button
        type="button"
        disabled
        aria-describedby={id}
        className="pointer-events-none min-h-11 rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted"
      >
        {label}
      </button>
      <span
        id={id}
        role="tooltip"
        className="invisible absolute bottom-full left-0 z-10 mb-2 w-max max-w-44 rounded-lg bg-night px-3 py-2 text-xs text-paper group-hover:visible group-focus:visible"
      >
        {note}
      </span>
    </div>
  );
}

function DashboardNavigation({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav aria-label={overview} className="grid gap-1">
      {navItems.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          prefetch={false}
          className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:bg-mist hover:text-ink"
        >
          {label}
        </Link>
      ))}
      <UnavailableButton
        id={mobile ? "mobile-settings-preview" : "settings-preview"}
        label={settings}
        note={dashboard.upload.note}
      />
      <div className="mt-3 border-t border-line pt-3">
        <Link
          href="/client"
          prefetch={false}
          className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold text-turquoise hover:bg-mist"
        >
          {dashboard.signOut}
        </Link>
      </div>
    </nav>
  );
}

function DashboardCard({
  id,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`dashboard-${id}-heading`}
      className="site-card min-w-0 p-5 sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <Icon className="shrink-0 text-turquoise" size={20} aria-hidden />
        <h2 id={`dashboard-${id}-heading`} className="subheading">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function previewPdf(name: string) {
  const fileTitle = name.replace(/\.pdf$/, "").replace(/[\\()]/g, "\\$&");
  const stream = `BT /F1 22 Tf 56 730 Td (${fileTitle}) Tj /F1 12 Tf 0 -28 Td (${dashboard.upload.note}) Tj ET\n`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((object, index) => {
    const offset = pdf.length;
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return `${String(offset).padStart(10, "0")} 00000 n \n`;
  });

  const start = pdf.length;
  pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
  return `data:application/pdf,${encodeURIComponent(pdf)}`;
}

export function ClientDashboard() {
  const { review, documents, upload, invoice, messages } = dashboard;

  return (
    <div className="bg-mist/45 pb-20 pt-[calc(var(--header-height)+2.5rem)] md:pb-28 md:pt-[calc(var(--header-height)+4rem)]">
      <Container>
        <div
          id="overview"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 md:mb-10"
        >
          <h1 className="heading">{dashboard.headline}</h1>
          <p className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-turquoise">
            {portal.badge}
          </p>
        </div>
        <div className="grid items-start gap-5 md:grid-cols-[minmax(10rem,1fr)_minmax(0,4fr)] lg:gap-7">
          <details className="site-card group p-3 md:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              {overview}
              <ChevronDown
                className="group-open:rotate-180"
                size={18}
                aria-hidden
              />
            </summary>
            <div className="mt-2 border-t border-line pt-2">
              <DashboardNavigation mobile />
            </div>
          </details>
          <aside className="site-card hidden p-3 md:block">
            <DashboardNavigation />
          </aside>
          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-2">
            <DashboardCard
              id="next-review"
              title={review.title}
              icon={CalendarDays}
            >
              <p className="font-semibold">{review.date}</p>
              <p className="mb-5 mt-1 text-sm text-muted">{review.time}</p>
              <UnavailableButton
                id="calendar-preview"
                label={review.button}
                note={upload.note}
              />
            </DashboardCard>
            <DashboardCard
              id="documents"
              title={documents.title}
              icon={FileText}
            >
              <ul className="divide-y divide-line" role="list">
                {documents.items.map((name) => (
                  <li
                    key={name}
                    className="flex min-h-12 flex-wrap items-center justify-between gap-x-2 py-0.5 text-sm"
                  >
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {name}
                    </span>
                    <a
                      href={previewPdf(name)}
                      download={name}
                      aria-label={`${documents.button} ${name}`}
                      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm font-semibold text-turquoise hover:underline"
                    >
                      <Download size={15} aria-hidden />
                      {documents.button}
                    </a>
                  </li>
                ))}
              </ul>
            </DashboardCard>
            <DashboardCard id="upload-files" title={upload.title} icon={Upload}>
              <ClientFileDrop />
            </DashboardCard>
            <DashboardCard
              id="invoices"
              title={invoice.title}
              icon={CreditCard}
            >
              <div className="mb-5 flex flex-wrap justify-between gap-3 border-b border-line pb-5 text-sm">
                <div>
                  <p className="font-semibold">{invoice.number}</p>
                  <p className="text-muted">{invoice.description}</p>
                </div>
                <div>
                  <p className="text-base font-semibold">{invoice.amount}</p>
                  <p className="text-muted">{invoice.due}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <UnavailableButton
                  id="stripe-preview"
                  label={invoice.stripe}
                  note={invoice.tooltip}
                />
                <UnavailableButton
                  id="paypal-preview"
                  label={invoice.paypal}
                  note={invoice.tooltip}
                />
              </div>
            </DashboardCard>
            <DashboardCard
              id="messages"
              title={messages.title}
              icon={MessageSquare}
            >
              <figure>
                <blockquote>“{messages.body}”</blockquote>
                <figcaption className="mt-2 text-sm text-muted">
                  {messages.sender}, {messages.age}
                </figcaption>
              </figure>
            </DashboardCard>
          </div>
        </div>
      </Container>
    </div>
  );
}
