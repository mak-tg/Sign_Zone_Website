import { PROCESS_STEPS } from '@/data/siteData'

export default function ProcessSteps({ asH1 = false }: { asH1?: boolean }) {
  const Heading = asH1 ? 'h1' : 'h2'

  return (
    <section className="paper sec" id="process">
      <div className="wrap">
        <div className="process-heading">
          <Heading className="disp sec-h">Your sign in six steps</Heading>
          <p className="lead">One project manager from quote to installation.</p>
        </div>
        <ol className="steps" id="steps">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="disp" aria-hidden="true" style={{ fontSize: 36, color: 'var(--blue)', lineHeight: 1 }}>
                  0{i + 1}
                </span>
                <span className="badge">{step.timing}</span>
              </div>
              <span style={{ fontSize: 21, fontWeight: 800, color: 'var(--navy)' }}>
                {step.title}
              </span>
              <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--muted)' }}>
                {step.desc}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
