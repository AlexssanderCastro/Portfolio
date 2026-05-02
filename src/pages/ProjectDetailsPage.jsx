import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage'
import { useTheme } from '../context/useTheme'
import { UI_TEXT } from '../i18n/uiText'
import { fetchProjectBySlug } from '../services/projectService'
import { localize } from '../utils/localize'
import { getTechnologyIcon, getTechnologyDocUrl } from '../utils/technologyIcon'

function ProjectDetailsPage() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const { language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const uiText = UI_TEXT[language]
  const text = uiText.details

  useEffect(() => {
    async function loadProject() {
      const data = await fetchProjectBySlug(slug)
      setProject(data)
    }

    loadProject()
  }, [slug])

  if (!project) {
    return (
      <main className="page page--details">
        <div className="details-empty">
          <h1>{text.projectNotFound}</h1>
          <p>{text.brokenLinkMessage}</p>
          <Link to="/" className="btn btn--solid">
            {text.backToHome}
          </Link>
        </div>
      </main>
    )
  }

  const localizedTitle = localize(project.title, language)
  const localizedDescription = localize(project.description, language)
  const localizedChallenge = localize(project.challenge, language)
  const localizedSolution = localize(project.solution, language)
  const localizedRole = localize(project.role, language)
  const projectHighlights = Array.isArray(project.highlights) ? project.highlights : []

  return (
    <main className="page page--details">
      <Link to="/" className="btn btn--ghost details-back details-back--top">
        {text.back}
      </Link>

      <section className="details-intro">
        <div className="section-inner">
          <div className="language-switch" aria-label={uiText.languageSwitchAria}>
            <button
              type="button"
              className={`btn btn--ghost ${language === 'pt' ? 'is-active' : ''}`}
              onClick={() => setLanguage('pt')}
            >
              Português
            </button>
            <button
              type="button"
              className={`btn btn--ghost ${language === 'en' ? 'is-active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
            <button
              type="button"
              className="btn btn--ghost theme-toggle"
              onClick={toggleTheme}
              aria-label={uiText.themeToggleAria}
              title={theme === 'dark' ? uiText.themeDark : uiText.themeLight}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M1.5 12s3.8-6.5 10.5-6.5S22.5 12 22.5 12s-3.8 6.5-10.5 6.5S1.5 12 1.5 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M3 3l18 18" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M1.5 12s3.8-6.5 10.5-6.5S22.5 12 22.5 12s-3.8 6.5-10.5 6.5S1.5 12 1.5 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
              )}
            </button>
          </div>

          <div className="details-hero">
            <div className="details-hero__copy">
              <h1>{localizedTitle}</h1>
              <p className="hero__lead">{localizedDescription}</p>

              {project.showLiveSite && project.liveUrl ? (
                <a
                  className="btn btn--solid btn--alt btn--hero-cta"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {text.viewLiveSite}
                </a>
              ) : null}
            </div>

            <div className="details-hero__media">
              <img
                className="details-card__image"
                src={project.imageUrl}
                alt={`${text.imageAltPrefix} ${localizedTitle}`}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="details-curve" aria-hidden="true"></div>

      <section className="details-content">
        <div className="section-inner section-inner--content">
          <article className="details-card">
            <div className="details-card__content">
              <div className="details-grid">
                <section>
                  <h2>{text.sections.challenge}</h2>
                  <p>{localizedChallenge}</p>
                </section>
                <section>
                  <h2>{text.sections.solution}</h2>
                  <p>{localizedSolution}</p>
                </section>
                <section>
                  <h2>{text.sections.role}</h2>
                  <p>{localizedRole}</p>
                </section>
                <section>
                  <h2>{text.sections.technologies}</h2>
                  <div className="project-card__tags">
                    {project.stack.map((tech) => {
                      const icon = getTechnologyIcon(tech)
                      const docUrl = getTechnologyDocUrl(tech)

                      return (
                        <a
                          key={`${project.id}-details-${tech}`}
                          href={docUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-card__tag"
                          aria-label={`${tech} documentation`}
                          title={tech}
                        >
                          {icon ? <img src={icon} alt={tech} /> : null}
                        </a>
                      )
                    })}
                  </div>
                </section>
              </div>

              {projectHighlights.length > 0 ? (
                <section className="project-highlights">
                  <h2>{text.highlightsTitle}</h2>

                  <div className="project-highlights__grid">
                    {projectHighlights.map((item) => (
                      <article key={item.id} className="project-highlights__item">
                        <img
                          src={item.imageUrl}
                          alt={`${localizedTitle} - highlight ${item.id}`}
                          className="project-highlights__image"
                        />
                        <p>{localize(item.comment, language)}</p>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              <div className="details-actions">
                {project.showGithub && project.githubUrl ? (
                  <a
                    className="btn btn--solid"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {text.viewOnGithub}
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}

export default ProjectDetailsPage
