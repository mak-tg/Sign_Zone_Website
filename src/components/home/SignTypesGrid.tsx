'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SIGN_TYPES } from '@/data/siteData'
import { observeGridReveals } from '@/lib/observeGridReveals'

const CATEGORIES: [string, string][] = [
  ['all', 'All signs'],
  ['ext', 'Exterior'],
  ['int', 'Interior'],
  ['veh', 'Vehicle & graphics'],
  ['dig', 'Digital & LED'],
]

const CAT_LABELS: Record<string, string> = {
  ext: 'Exterior',
  int: 'Interior',
  veh: 'Vehicle & graphics',
  dig: 'Digital & LED',
}

const SIGN_HREFS: Record<string, string> = {
  'Channel letters': '/channel-letters',
  'Monument signs': '/monument-signs',
  'Pylon & pole signs': '/pylon-signs',
  'Cabinet & lightbox signs': '/storefront-signs',
  'Blade & projecting signs': '/blade-signs',
  'Awnings & canopies': '/awnings-canopies',
  'Lobby & logo walls': '/lobby-signs',
  'ADA & wayfinding': '/interior-ada-signs',
  'Wall murals & graphics': '/wall-murals',
  'Vehicle wraps': '/vehicle-wraps',
  'Window graphics': '/window-graphics',
  'Banners & temporary': '/banners-temporary',
  'LED message centers': '/led-message-centers',
  'Digital menu boards': '/digital-menu-boards',
  'Sign repair & relighting': '/sign-repair',
}

export default function SignTypesGrid({
  asH1 = false,
  showQuoteLink = false,
}: {
  asH1?: boolean
  showQuoteLink?: boolean
}) {
  const [activeCat, setActiveCat] = useState('all')
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (grid) return observeGridReveals(grid, '.card')
  }, [activeCat])

  const filteredSigns = SIGN_TYPES.filter(
    (s) => activeCat === 'all' || s.cat === activeCat
  )

  return (
    <section
      className="light sec"
      id="signs"
      style={asH1 && !showQuoteLink ? { paddingTop: 64, paddingBottom: 64 } : undefined}
    >
      <div className="wrap">
        <div className="eyebrow">Every kind of sign</div>
        {asH1 ? (
          <h1 className="disp sec-h">
            Find the right sign for your business.
          </h1>
        ) : (
          <h2 className="disp sec-h">
            Find the right sign for your business.
          </h2>
        )}

        <div
          className="chips"
          role="group"
          aria-label="Filter sign types"
          id="catChips"
          style={{ marginTop: 36 }}
        >
          {CATEGORIES.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="chip"
              aria-pressed={activeCat === key}
              onClick={() => setActiveCat(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid-auto" id="signGrid" ref={gridRef} style={{ marginTop: 28 }}>
          {filteredSigns.map((s) => {
            const href = SIGN_HREFS[s.name] ?? `/quote?type=${s.quoteType}`

            return (
              <Link
                key={s.name}
                href={href}
                className="card"
                data-quote={s.featured ? undefined : s.quoteType}
                style={{ minHeight: 200 }}
              >
                <img
                  className="sign-photo"
                  src={s.image}
                  alt={`Illustrative example of ${s.name.toLowerCase()}`}
                  loading="lazy"
                />
                <span className="tag">{CAT_LABELS[s.cat]} · Illustrative example</span>
                <span
                  className="disp"
                  style={{
                    fontSize: 24,
                    lineHeight: 1.05,
                    color: 'var(--navy)',
                    marginTop: 10,
                  }}
                >
                  {s.name}
                </span>
                <span
                  style={{
                    fontSize: 15,
                    lineHeight: 1.5,
                    color: 'var(--muted)',
                    marginTop: 10,
                    flex: 1,
                  }}
                >
                  {s.desc}
                </span>
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginTop: 18,
                    paddingTop: 14,
                    borderTop: '1px solid #EDF1F7',
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--blue)' }}>
                    Explore →
                  </span>
                </span>
              </Link>
            )
          })}
        </div>

        {showQuoteLink && (
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href="/quote" className="btn btn-blue">Get a free quote</Link>
          </div>
        )}
      </div>
    </section>
  )
}
