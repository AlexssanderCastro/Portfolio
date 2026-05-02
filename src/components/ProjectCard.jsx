import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage'
import { UI_TEXT } from '../i18n/uiText'
import { localize } from '../utils/localize'
import { getTechnologyIcon, getTechnologyDocUrl } from '../utils/technologyIcon'

function ProjectCard({ project }) {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const text = UI_TEXT[language].projectCard
  const localizedTitle = localize(project.title, language)
  const localizedSubtitle = localize(project.subtitle, language)

  const handleOpen = () => {
    navigate(`/projetos/${project.slug}`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleOpen()
    }
  }

  return (
    <article
      className="project-card"
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${text.openProjectLabel} ${localizedTitle}`}
    >
      <div className="project-card__media">
        <img
          className="project-card__image"
          src={project.imageUrl}
          alt={`${text.imageAltPrefix} ${localizedTitle}`}
        />
      </div>
      <div className="project-card__content">
        <div>
          <p className="project-card__year">{project.year}</p>
          <h3>{localizedTitle}</h3>
          <p className="project-card__subtitle">{localizedSubtitle}</p>
        </div>

        <div className="project-card__tags" aria-label={text.usedTechnologies}>
          {project.stack.map((tech) => {
            const icon = getTechnologyIcon(tech)
            const docUrl = getTechnologyDocUrl(tech)

            return (
              <a
                key={`${project.id}-${tech}`}
                href={docUrl}
                target="_blank"
                rel="noreferrer"
                className="project-card__tag"
                aria-label={`${tech} documentation`}
                title={tech}
                onClick={(event) => event.stopPropagation()}
              >
                {icon ? <img src={icon} alt={tech} /> : null}
              </a>
            )
          })}
        </div>

        <div className="project-card__actions">
          <button type="button" className="btn btn--ghost">
            {text.seeDetails}
          </button>
          {project.showGithub && project.githubUrl ? (
            <a
              className="btn btn--solid"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`${text.openGithubLabel} ${localizedTitle}`}
            >
              {text.github}
            </a>
          ) : null}

          {project.showLiveSite && project.liveUrl ? (
            <a
              className="btn btn--solid btn--alt"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`${text.openLiveSiteLabel} ${localizedTitle}`}
            >
              {text.liveSite}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
