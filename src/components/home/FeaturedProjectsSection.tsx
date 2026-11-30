import Link from 'next/link'
import { FEATURED_PROJECTS, PROJECTS } from '@/data/projectsData'

const projectArrow = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
)

export default function FeaturedProjectsSection() {
  const featuredProjects = FEATURED_PROJECTS.flatMap((feature) => {
    const project = PROJECTS.find(({ id }) => id === feature.id)
    return project ? [{ ...feature, project }] : []
  })

  return (
    <section className="dark sec home-featured-projects" id="featured-projects" aria-labelledby="featured-projects-heading">
      <div className="wrap">
        <div className="featured-projects-heading">
          <h2 className="disp sec-h" id="featured-projects-heading">Featured projects</h2>
          <Link href="/projects" className="featured-projects-all">View full portfolio</Link>
        </div>

        <div className="featured-projects-grid">
          {featuredProjects.map(({ id, type, detail, project }, index) => (
            <Link className={index === 0 ? 'featured-project featured-project-lead' : 'featured-project'} href={`/projects#${id}`} key={id}>
              <div className="featured-project-photo">
                <img src={project.image} alt="" loading="lazy" width={600} height={450} />
              </div>
              <div className="featured-project-copy">
                <span className="featured-project-location">{type} · {project.city}</span>
                <h3>
                  <span>{project.name}</span>
                  {index !== 0 && projectArrow}
                </h3>
                <p className="featured-project-detail">{detail}</p>
                {index === 0 && (
                  <span className="btn btn-blue btn-sm featured-project-action">
                    View case study {projectArrow}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
