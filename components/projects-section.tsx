import { Content } from 'v0-cms/react'
import type { Project } from '@/lib/cms'

type ProjectsSectionProps = {
  projects: Project[]
  whatsappHref: string
}

export function ProjectsSection({ projects, whatsappHref }: ProjectsSectionProps) {
  const [featured, ...moreProjects] = projects

  if (!featured) {
    return null
  }

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <div>
          <p className="eyebrow">OUR PROJECTS</p>
          <h2>Water for every season.</h2>
        </div>
        <p className="section-intro">Practical projects help families access what they need while caring for the community we share.</p>
      </div>

      <article className="project-feature">
        <div className="project-image-wrap">
          <img
            className="project-image"
            src={featured.data.imageUrl}
            alt={featured.data.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-copy">
          <div className="project-copy-heading">
            <p className="project-kicker">{featured.data.kicker}</p>
            <h3>{featured.title}</h3>
          </div>
          <div className="project-copy-detail">
            <p className="project-summary">{featured.data.description}</p>
            <Content markdown={featured.body} className="project-body" />
            <a className="button button-dark project-action" href={whatsappHref} target="_blank" rel="noreferrer">
              Ask about this project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>

      {moreProjects.length > 0 && (
        <div className="project-grid">
          {moreProjects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="project-card-image-wrap">
                <img
                  className="project-card-image"
                  src={project.data.imageUrl}
                  alt={project.data.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="project-card-copy">
                <p className="project-kicker">{project.data.kicker}</p>
                <h3>{project.title}</h3>
                <p>{project.data.description}</p>
                <a className="text-link project-card-link" href={whatsappHref} target="_blank" rel="noreferrer">
                  Ask about this project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
