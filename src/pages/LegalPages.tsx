import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  summary: string;
  children: React.ReactNode;
}

function LegalHeader() {
  return (
    <header className="fixed top-0 w-full z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center space-x-3 group text-left">
          <div className="w-9 h-9 bg-slate-950 rounded flex items-center justify-center border border-slate-800 group-hover:border-sky-700 transition-colors duration-250 ease-out">
            <span className="font-mono font-bold text-sm tracking-tight text-white">TS</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight text-slate-950 leading-none">
              TACTICAL SCALE
            </span>
            <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-500 mt-1">
              Project Delivery &amp; Applied AI
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center space-x-2 text-sm font-semibold">
          <a
            href="/"
            className="px-4 py-2 rounded-lg text-slate-700 hover:text-sky-700 hover:bg-slate-100 transition-all duration-250 ease-out"
          >
            Overview
          </a>
          <a
            href="/#ai-lab"
            className="px-4 py-2 rounded-lg text-slate-700 hover:text-sky-700 hover:bg-slate-100 transition-all duration-250 ease-out"
          >
            AI Lab
          </a>
          <a
            href="/#enterprise"
            className="px-4 py-2 rounded-lg text-slate-700 hover:text-sky-700 hover:bg-slate-100 transition-all duration-250 ease-out"
          >
            Enterprise
          </a>
        </nav>

        <div className="flex items-center space-x-3">
          <a
            href="mailto:sam@tactical-scale.com?subject=Tactical%20Scale%3A%20Legal%20%26%20Privacy%20Enquiry"
            className="bg-slate-950 hover:bg-sky-700 text-white px-4 py-2.5 rounded-lg text-xs font-semibold transition-all duration-250 ease-out inline-flex items-center space-x-1.5"
          >
            <span>Direct Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" />
          </a>
        </div>
      </div>
    </header>
  );
}

function LegalFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-slate-400">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-white font-bold text-sm">
            <span>TACTICAL SCALE</span>
            <span className="text-slate-600">|</span>
            <span className="text-sky-400 font-semibold text-xs">tactical-scale.com</span>
          </div>
          <p className="text-slate-400">
            Trading Identity:{' '}
            <strong className="text-slate-200">
              Tat Shun Leung (Sam Leung) trading as Tactical Scale
            </strong>
          </p>
          <p className="text-slate-500">
            Greater London, United Kingdom | Contact:{' '}
            <a
              href="mailto:sam@tactical-scale.com"
              className="text-sky-400 hover:text-sky-300 font-semibold transition-colors duration-250 ease-out"
            >
              sam@tactical-scale.com
            </a>
          </p>
        </div>

        <div className="flex flex-col md:items-end space-y-2">
          <div className="flex flex-wrap items-center gap-4 text-slate-300 font-semibold">
            <a href="/" className="hover:text-sky-400 transition-colors duration-250 ease-out">
              Overview
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="/#ai-lab"
              className="hover:text-sky-400 transition-colors duration-250 ease-out"
            >
              AI Lab
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="/#enterprise"
              className="hover:text-sky-400 transition-colors duration-250 ease-out"
            >
              Enterprise
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="/privacy"
              className="hover:text-sky-400 transition-colors duration-250 ease-out"
            >
              Privacy Policy
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="/terms"
              className="hover:text-sky-400 transition-colors duration-250 ease-out"
            >
              Terms of Use
            </a>
          </div>
          <div className="text-slate-500">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Tat Shun Leung (Sam
            Leung) trading as Tactical Scale. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

function LegalLayout({ eyebrow, title, lastUpdated, summary, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LegalHeader />

      <main className="flex-1 pt-28 pb-16 sm:pt-32 sm:pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <a
              href="/"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-sky-700 hover:text-slate-950 transition-colors duration-250 ease-out"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Tactical Scale</span>
            </a>
          </div>

          <header className="pb-8 border-b border-slate-200 mb-8">
            <div className="text-xs font-bold uppercase tracking-widest text-sky-700 mb-2">
              {eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 mb-3">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl mb-3">
              {summary}
            </p>
            <div className="text-xs font-semibold text-slate-500">
              Last updated: {lastUpdated} | Jurisdiction: England and Wales
            </div>
          </header>

          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {children}
          </div>

          <div className="mt-8 bg-slate-950 text-white rounded-lg border border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                Direct Legal &amp; Data Protection Contact
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                Tat Shun Leung (Sam Leung) trading as Tactical Scale, Greater London, United
                Kingdom.
              </p>
            </div>
            <a
              href="mailto:sam@tactical-scale.com"
              className="px-4 py-2.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors duration-250 ease-out inline-flex items-center space-x-2 shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>sam@tactical-scale.com</span>
            </a>
          </div>
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="UK GDPR &amp; PECR Compliance Notice"
      title="Privacy Policy"
      lastUpdated="7 December 2026"
      summary="How Tat Shun Leung (Sam Leung) trading as Tactical Scale handles personal data on tactical-scale.com and in B2B consultancy communications under the UK GDPR and the Privacy and Electronic Communications Regulations (PECR)."
    >
      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">1. Data Controller &amp; Identity</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          The data controller responsible for personal data processed through{' '}
          <strong className="text-slate-900">tactical-scale.com</strong> is{' '}
          <strong className="text-slate-900">
            Tat Shun Leung (Sam Leung) trading as Tactical Scale
          </strong>
          , an independent IT delivery and applied AI consultancy based in Greater London, United
          Kingdom. You can contact the controller directly at{' '}
          <a
            href="mailto:sam@tactical-scale.com"
            className="text-sky-700 hover:text-slate-950 font-semibold underline"
          >
            sam@tactical-scale.com
          </a>
          .
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">2. Personal Data We Collect</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          This website is a static portfolio and informational B2B site with no user accounts or
          public comment forms. Personal data is collected only when you initiate contact by
          emailing{' '}
          <a
            href="mailto:sam@tactical-scale.com"
            className="text-sky-700 hover:text-slate-950 font-semibold underline"
          >
            sam@tactical-scale.com
          </a>{' '}
          or submitting a direct commercial enquiry. This typically includes your name, business
          email address, organisation, role, and the contents of your message.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          3. Hosting Infrastructure &amp; Server Logs
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          <strong className="text-slate-900">tactical-scale.com</strong> is hosted on{' '}
          <strong className="text-slate-900">GitHub Pages</strong>, with{' '}
          <strong className="text-slate-900">Cloudflare</strong> providing DNS routing and edge
          security where applicable. When your browser requests static pages or assets, GitHub Pages
          and Cloudflare automatically process limited technical connection metadata (such as IP
          address, request timestamp, requested URL, and user agent) strictly to deliver content
          reliably, mitigate DDoS attacks, and maintain network security.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          4. Cookies &amp; Tracking (PECR)
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Tactical Scale does not deploy third-party advertising trackers, cross-site profiling
          pixels, behavioural analytics suites, or marketing cookies on tactical-scale.com. Only
          strictly necessary hosting and edge security protections provided by GitHub Pages and
          Cloudflare (where required for bot or DDoS mitigation) apply when serving static HTTP
          responses.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          5. Lawful Bases &amp; Data Retention
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Enquiry and consultancy correspondence data is processed under{' '}
          <strong className="text-slate-900">UK GDPR Article 6(1)(b)</strong> (steps requested prior
          to entering into a contract) and{' '}
          <strong className="text-slate-900">Article 6(1)(f)</strong> (legitimate interests in
          responding to B2B commercial enquiries and protecting our infrastructure). Enquiry records
          are retained only for as long as necessary to conclude discussions or fulfil statutory UK
          record-keeping obligations, and are reviewed periodically for deletion.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">6. Your UK GDPR Rights</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Subject to statutory exemptions, you have the right under the UK GDPR to request access to
          your personal data, rectification of inaccurate details, erasure, restriction of
          processing, data portability, or to object to processing based on legitimate interests. To
          exercise any right, email{' '}
          <a
            href="mailto:sam@tactical-scale.com"
            className="text-sky-700 hover:text-slate-950 font-semibold underline"
          >
            sam@tactical-scale.com
          </a>
          .
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          7. Complaints &amp; Supervisory Authority
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          If you have any concern about how your information is handled, please contact{' '}
          <a
            href="mailto:sam@tactical-scale.com"
            className="text-sky-700 hover:text-slate-950 font-semibold underline"
          >
            sam@tactical-scale.com
          </a>{' '}
          first so we can resolve it promptly. You also have the right to lodge a complaint with the
          UK supervisory authority, the Information Commissioner&apos;s Office (ICO), at{' '}
          <a
            href="https://ico.org.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 hover:text-slate-950 font-semibold underline"
          >
            https://ico.org.uk
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Website Legal Notice"
      title="Terms of Use"
      lastUpdated="7 December 2026"
      summary="Terms governing access to tactical-scale.com, operated by Tat Shun Leung (Sam Leung) trading as Tactical Scale."
    >
      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">1. Operator &amp; Acceptance</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          This website (<strong className="text-slate-900">tactical-scale.com</strong>) is operated
          by{' '}
          <strong className="text-slate-900">
            Tat Shun Leung (Sam Leung) trading as Tactical Scale
          </strong>
          , based in Greater London, United Kingdom. By accessing or browsing this website, you
          agree to these Terms of Use. If you do not agree, please discontinue use of the site.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          2. Intellectual Property Ownership
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Unless stated otherwise, all original website copy, editorial materials, architecture
          blueprints, visual diagrams, and layout designs on tactical-scale.com are the
          intellectual property of Tat Shun Leung (Sam Leung) trading as Tactical Scale. Co-developed
          systems retain attribution to collaborating technical partners, and linked public GitHub
          repositories remain governed by their respective open-source licences.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          3. Informational Only &amp; AI Demo Disclaimer
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          All case studies, architecture blueprints, governance matrices, and linked AI prototypes on
          tactical-scale.com are provided strictly for general informational and demonstration
          purposes on an &quot;as is&quot; basis. Nothing on this website constitutes formal legal,
          regulatory, financial, cybersecurity, or engineering advice, nor creates a client or
          consultancy engagement. Commercial advisory and technical delivery services are governed
          exclusively by a separately agreed written contract or Statement of Work (SOW).
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">4. External Links</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Links to third-party platforms (including GitHub, Devpost, LinkedIn, YouTube, Credly,
          Microsoft Learn, and external demo hosts) are provided for convenience and verification
          only. Tactical Scale has no control over third-party sites and accepts no responsibility
          for their availability, security, or content.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">5. Limitation of Liability</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          To the fullest extent permitted by applicable law, Tat Shun Leung (Sam Leung) trading as
          Tactical Scale excludes all implied warranties relating to this website and shall not be
          liable for any indirect, incidental, or consequential loss arising from reliance on
          informational materials or demonstration prototypes linked from tactical-scale.com.
          Nothing in these terms limits liability where exclusion is prohibited under English law.
        </p>
      </section>

      <section className="p-6 sm:p-8 space-y-2.5">
        <h2 className="text-lg font-extrabold text-slate-950">
          6. Governing Law &amp; Jurisdiction
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          These Terms of Use and any dispute or claim arising out of or in connection with them or
          their subject matter are governed by the laws of{' '}
          <strong className="text-slate-900">England and Wales</strong>, and the courts of England
          and Wales shall have exclusive jurisdiction. Enquiries may be directed to{' '}
          <a
            href="mailto:sam@tactical-scale.com"
            className="text-sky-700 hover:text-slate-950 font-semibold underline"
          >
            sam@tactical-scale.com
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
