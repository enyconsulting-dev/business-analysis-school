import Link from "next/link";
import type { PolicyDocument, PolicyKey } from "@/lib/policies";

const policyLinks: { key: PolicyKey; href: string; label: string }[] = [
  { key: "terms", href: "/terms", label: "Terms of Use" },
  { key: "privacy", href: "/privacy-policy", label: "Privacy Policy" },
  { key: "refund", href: "/refund-policy", label: "Refund Policy" },
];

function PolicyText({ text }: { text: string }) {
  const labelMatch = text.match(/^([^:]{1,70}:)\s*(.*)$/);

  if (labelMatch) {
    return (
      <p>
        <strong>{labelMatch[1]}</strong> {labelMatch[2]}
      </p>
    );
  }

  return <p>{text}</p>;
}

export default function PolicyPage({
  policyKey,
  document,
}: {
  policyKey: PolicyKey;
  document: PolicyDocument;
}) {
  return (
    <div className="min-h-screen bg-[#f7f8fb] text-navy">
      <section className="relative overflow-hidden border-b border-white/10 bg-navy-deep text-white">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-orchid/20 blur-3xl" />
        <div className="relative mx-auto max-w-[1140px] px-6 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/60 no-underline transition-colors hover:text-gold"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <div className="mt-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Policies &amp; information
            </div>
            <h1 className="font-serif text-[clamp(2.7rem,6vw,4.7rem)] leading-[1.02]">
              {document.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
              {document.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/50">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-gold">◷</span>
                Effective {document.effectiveDate}
              </span>
              <span>ENY Consulting Inc. · Business Analysis School</span>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-[68px] z-20 border-b border-gray-200/80 bg-white/95 backdrop-blur">
        <nav
          aria-label="Policy pages"
          className="mx-auto flex max-w-[1140px] gap-2 overflow-x-auto px-6 py-3 md:px-10"
        >
          {policyLinks.map((link) => {
            const active = link.key === policyKey;
            return (
              <Link
                key={link.key}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold no-underline transition-colors ${
                  active
                    ? "bg-navy text-white"
                    : "text-gray-500 hover:bg-gray-100 hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-start gap-8 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-36">
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(11,29,58,0.04)]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="m-0 text-sm font-bold text-navy">On this page</h2>
              <span className="text-xs text-gray-400">
                {document.sections.length} sections
              </span>
            </div>
            <nav aria-label="On this page">
              <ol className="m-0 max-h-[50vh] list-none space-y-1 overflow-y-auto p-0 lg:max-h-[calc(100vh-13rem)]">
                {document.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`block rounded-lg px-3 py-2 text-[0.8rem] leading-snug text-gray-500 no-underline transition-colors hover:bg-orchid/5 hover:text-orchid ${
                        section.level > 1 ? "ml-3 border-l border-gray-100 pl-4" : ""
                      }`}
                    >
                      {section.number && (
                        <span className="mr-1.5 text-gray-400">{section.number} </span>
                      )}
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="mt-4 rounded-2xl border border-gold/20 bg-gold/[0.07] p-5">
            <p className="m-0 text-sm font-bold text-navy">Questions?</p>
            <p className="mb-3 mt-2 text-xs leading-relaxed text-gray-500">
              Our team can help clarify any part of this policy.
            </p>
            <a
              href="mailto:support@businessanalysisschool.com"
              className="text-xs font-bold text-orchid no-underline hover:underline"
            >
              Contact support <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>

        <article className="min-w-0 rounded-2xl border border-gray-200/80 bg-white px-6 py-8 shadow-[0_12px_40px_rgba(11,29,58,0.04)] md:px-10 md:py-10">
          <div className="mb-8 border-b border-gray-100 pb-6">
            <p className="m-0 text-sm leading-relaxed text-gray-500">
              Please read this information carefully. It explains how our relationship with you works and what you can expect from Business Analysis School.
            </p>
          </div>

          <div className="space-y-10">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-40"
              >
                <h2
                  className={`mb-4 mt-0 font-serif leading-tight text-navy ${
                    section.level > 1
                      ? "text-2xl md:text-[1.7rem]"
                      : "text-[1.75rem] md:text-[2rem]"
                  }`}
                >
                  {section.number && (
                    <span className="mr-2 text-orchid/70">{section.number} </span>
                  )}
                  {section.title}
                </h2>
                <div className="article-content break-words">
                  {section.paragraphs.map((paragraph, index) => (
                    <PolicyText key={`${section.id}-${index}`} text={paragraph} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-navy-deep p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <p className="m-0 font-serif text-2xl">Need a hand?</p>
              <p className="mb-0 mt-1 text-sm text-white/55">
                We’re happy to help with questions about this information.
              </p>
            </div>
            <a
              href="mailto:support@businessanalysisschool.com"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-bold text-navy no-underline transition-colors hover:bg-gold-lt"
            >
              Email our team
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
