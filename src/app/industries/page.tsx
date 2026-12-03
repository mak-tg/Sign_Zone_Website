import type { Metadata } from 'next'
import Link from 'next/link'
import { INDUSTRY_PROFILES } from '@/data/industryData'
import { PROJECTS } from '@/data/projectsData'

export const metadata: Metadata = {
  title: 'Commercial Signs by Industry | Restaurants, Healthcare, Retail & Corporate',
  description:
    'Custom business signage engineered for your specific industry: restaurants, retail storefronts, medical & dental practices, wellness studios, corporate offices, and franchises across DFW.',
  alternates: {
    canonical: '/industries',
  },
  openGraph: {
    title: 'Commercial Signs by Industry | Sign Zone DFW',
    description:
      'We handle landlord sign criteria, municipal permitting, UL 48 fabrication, and TDLR-licensed installation for North Texas industries.',
    url: 'https://www.signzoneusa.com/industries',
  },
}

const TURNKEY_PILLARS = [
  {
    num: '01',
    tag: 'Site & Lease Audit',
    title: 'Landlord Criteria Review',
    body: 'We review your shopping center sign exhibit, mounting restrictions, and raceway vs. flush-mount rules before designing so your submittal clears property management on the first pass.',
  },
  {
    num: '02',
    tag: 'City Approvals',
    title: 'Municipal Permit Expediting',
    body: 'Square-footage caps, highway setbacks, and LED brightness curfews differ in Dallas, Frisco, Plano, and Fort Worth. We prepare sealed drawings and handle every city permit.',
  },
  {
    num: '03',
    tag: 'Built for Texas',
    title: 'UL 48 In-House Fabrication',
    body: 'Every channel letter, monument cabinet, and illuminated sign is fabricated in DFW with welded aluminum returns, UV-rated acrylics, and weather-sealed LEDs built for North Texas heat.',
  },
  {
    num: '04',
    tag: 'Final Hookup',
    title: 'Licensed TDLR Installation',
    body: 'Our own TDLR-licensed electrical sign crews handle crane rigging, structural anchoring, secondary electrical connections, and final municipal inspection sign-off.',
  },
] as const

export default function IndustriesPage() {
  const industries = Object.values(INDUSTRY_PROFILES)

  return (
    <div className="view" id="v-industries">
      {/* Hero Header */}
      <section
        className="dark industries-hub-hero"
        style={{ paddingTop: 48, paddingBottom: 48, borderBottom: '1px solid var(--line)' }}
      >
        <div className="wrap">
          <nav aria-label="Breadcrumb" style={{ fontSize: 14, color: 'var(--dmuted)', marginBottom: 20 }}>
            <Link href="/" style={{ color: 'var(--dmuted)', textDecoration: 'none' }}>Home</Link>
            {' / '}
            <span style={{ color: '#fff' }}>Industries</span>
          </nav>

          <span className="pill" style={{ marginBottom: 16 }}>
            <span className="dot" />
            DFW Commercial Sign Specialists · TDLR Licensed
          </span>

          <h1
            className="disp sec-h"
            style={{ fontSize: 'clamp(34px, 5vw, 54px)', lineHeight: 1.02, margin: 0, maxWidth: 880 }}
          >
            Commercial signs engineered for your industry.
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              color: 'var(--dsub)',
              margin: '20px 0 0',
              maxWidth: 740,
            }}
          >
            A quick-service drive-thru, a medical clinic, and a Class-A corporate office each face
            different landlord rules, city setback codes, and viewing-distance demands. Explore
            how we design, permit, and install sign packages tailored to your sector across
            Dallas–Fort Worth.
          </p>

          <div className="industries-jump-row" aria-label="Jump to an industry">
            {industries.map((ind) => (
              <a key={ind.slug} href={`#${ind.slug}`} className="industries-jump-chip">
                {ind.name}
              </a>
            ))}
          </div>

          <dl className="facts" style={{ marginTop: 28 }}>
            <div>
              <dt>Core Sectors</dt>
              <dd>{industries.length} Commercial Industries</dd>
            </div>
            <div>
              <dt>Portfolio Proof</dt>
              <dd>{PROJECTS.length}+ Verified DFW Installs</dd>
            </div>
            <div>
              <dt>Permit Coverage</dt>
              <dd>16+ North Texas Cities</dd>
            </div>
            <div>
              <dt>Turnkey Scope</dt>
              <dd>Design · Permit · Install</dd>
            </div>
          </dl>

          <div className="btn-row" style={{ marginTop: 26, gap: 14 }}>
            <Link href="/quote" className="btn btn-blue">
              Get a Free Quote →
            </Link>
            <a href="tel:4693607429" className="btn btn-ghost">
              Call 469-360-7429
            </a>
          </div>
        </div>
      </section>

      {/* Industry Directory Grid */}
      <section className="paper sec" style={{ padding: '64px 0 76px', borderBottom: '1px solid var(--soft)' }}>
        <div className="wrap">
          <div className="eyebrow">Explore by Sector</div>
          <h2 className="disp sec-h" style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', margin: '8px 0 12px' }}>
            Sign systems, landlord rules, and city codes by industry.
          </h2>
          <p className="lead" style={{ maxWidth: 680 }}>
            Select your business type to review recommended sign packages, common lease and
            permitting hurdles, and real DFW installations completed for clients in your sector.
          </p>

          <div className="industries-hub-grid">
            {industries.map((ind) => (
              <article key={ind.slug} id={ind.slug} className="industries-hub-card">
                {/* Legacy slug aliases for backwards compatibility */}
                {ind.slug === 'medical-dental' && <span id="medical" style={{ scrollMarginTop: 140, display: 'block' }} />}
                {ind.slug === 'shopping-centers' && <span id="centers" style={{ scrollMarginTop: 140, display: 'block' }} />}
                {ind.slug === 'churches-schools' && <span id="churches" style={{ scrollMarginTop: 140, display: 'block' }} />}
                {ind.slug === 'auto-dealerships' && <span id="auto" style={{ scrollMarginTop: 140, display: 'block' }} />}
                {ind.slug === 'offices' && <span id="corporate" style={{ scrollMarginTop: 140, display: 'block' }} />}

                <div className="industries-hub-card-top">
                  <span className="industries-hub-tag">{ind.name}</span>
                  <span className="industries-hub-meta">
                    {ind.projectIds.length} Verified Installs · {ind.turnaround}
                  </span>
                </div>

                <h3 className="disp industries-hub-title">
                  <Link href={`/industries/${ind.slug}`}>{ind.headline}</Link>
                </h3>

                <p className="industries-hub-summary">{ind.summary}</p>

                <div className="industries-hub-specs">
                  <div className="industries-hub-spec-box">
                    <span className="industries-hub-spec-label">Landlord &amp; Lease Criteria</span>
                    <p>{ind.landlordCriteria}</p>
                  </div>
                  <div className="industries-hub-spec-box">
                    <span className="industries-hub-spec-label">Municipal Permitting</span>
                    <p>{ind.permittingNotes}</p>
                  </div>
                </div>

                <div className="industries-hub-signs">
                  <span className="industries-hub-spec-label">Recommended Sign Types</span>
                  <div className="industries-hub-signs-list">
                    {ind.popularSigns.map((sign) => (
                      <Link key={sign.href + sign.label} href={sign.href} className="industries-hub-sign-pill">
                        {sign.label} →
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="industries-hub-card-foot">
                  <Link href={`/industries/${ind.slug}`} className="btn btn-blue btn-sm">
                    Explore {ind.name} →
                  </Link>
                  <Link href={`/quote?industry=${ind.slug}`} className="btn btn-ghost btn-sm">
                    Request Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Turnkey Process Pillars */}
      <section className="light sec" style={{ padding: '64px 0 76px', borderBottom: '1px solid var(--soft)' }}>
        <div className="wrap">
          <div className="eyebrow">Turnkey Execution</div>
          <h2 className="disp sec-h" style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', margin: '8px 0 12px' }}>
            What every DFW industry project includes.
          </h2>
          <p className="lead" style={{ maxWidth: 660 }}>
            Whether you are opening a single storefront or rolling out a multi-location brand,
            one licensed team handles every step under one roof.
          </p>

          <div className="industries-pillar-grid">
            {TURNKEY_PILLARS.map((pillar) => (
              <div key={pillar.num} className="industries-pillar-card">
                <div className="industries-pillar-head">
                  <span className="industries-pillar-badge">{pillar.num}</span>
                  <span className="industries-pillar-num">{pillar.tag}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="quote-banner" style={{ padding: '64px 0' }}>
        <div
          className="wrap industry-cta-wrap"
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}
        >
          <div>
            <div className="disp" style={{ fontSize: 'clamp(28px, 4vw, 38px)', lineHeight: 1.05 }}>
              Need signs tailored to your property?
            </div>
            <div className="quote-banner-sub" style={{ color: '#E6EEFF', marginTop: 8, fontSize: 17 }}>
              Send a facade photo or lease sign criteria for a free 3D mockup and written quote within 24 hours.
            </div>
          </div>
          <div className="btn-row" style={{ gap: 12 }}>
            <Link href="/quote" className="btn btn-blue">
              Start Free Quote →
            </Link>
            <a href="tel:4693607429" className="btn btn-ghost">
              Call 469-360-7429
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
