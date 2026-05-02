import { useEffect, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { useLanguage } from '../context/useLanguage'
import { useTheme } from '../context/useTheme'
import { TECH_BADGES, UI_TEXT } from '../i18n/uiText'
import { WORK_EXPERIENCES } from '../data/workExperiences'
import { localize } from '../utils/localize'
import { getTechnologyDocUrl } from '../utils/technologyIcon'
import { fetchProjects } from '../services/projectService'

function HomePage() {
  const [projects, setProjects] = useState([])
  const { language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const text = UI_TEXT[language]

  useEffect(() => {
    async function loadProjects() {
      const data = await fetchProjects()
      setProjects(data)
    }

    loadProjects()
  }, [])

  return (
    <main className="page page--home">
      <section className="home-intro">
        <div className="section-inner">
          <section className="hero hero--split">
            <div>
              <div className="language-switch" aria-label={text.languageSwitchAria}>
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
                  aria-label={text.themeToggleAria}
                  title={theme === 'dark' ? text.themeDark : text.themeLight}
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

              <h1 className="welcome-title" data-text={text.welcomeTitle}>
                {text.welcomeTitle}
              </h1>
              <p className="hero__lead">{text.welcomeLead}</p>
            </div>

            <aside className="hero-panel" aria-label={text.profileLabel}>
              <p className="hero-panel__title">{text.profileLabel}</p>
              <ul>
                {text.profileHighlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </aside>
          </section>
        </div>
      </section>

      <div className="curve-transition" aria-hidden="true"></div>

      <section className="home-content">
        <div className="section-inner section-inner--content">
          <section className="section-header">
            <h2>{text.featuredProjectsTitle}</h2>
          </section>

          <section className="project-grid" aria-label={text.projectListAria}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </section>

          <div className="section-blue-divider" aria-hidden="true">
            <span></span>
          </div>

          <section className="work-experiences" aria-label={text.experiencesTitle}>
            <h2>{text.experiencesTitle}</h2>
            <div className="work-experiences__list">
              {WORK_EXPERIENCES.map((exp) => (
                <article key={exp.id} className="work-experience-card">
                  <div>
                    <h3>{localize(exp.title, language)}</h3>
                    {exp.subtitle ? (
                      <p className="work-experience__subtitle">{localize(exp.subtitle, language)}</p>
                    ) : null}
                    <p className="work-experience__period">{localize(exp.period, language)}</p>
                    <p className="work-experience__desc">{localize(exp.description, language)}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="section-blue-divider" aria-hidden="true">
            <span></span>
          </div>

          <section className="tech-stack" aria-label={text.technologiesTitle}>
            <h2>{text.technologiesTitle}</h2>

            <div className="tech-stack__group">
              <h3>{text.technologiesGroups.languages}</h3>
              <div className="tech-stack__badges">
                {TECH_BADGES.languages.map((badge) => {
                  const docUrl = getTechnologyDocUrl(badge.alt)
                  return docUrl ? (
                    <a
                      key={badge.src}
                      href={docUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tech-badge"
                      title={badge.alt}
                    >
                      <img src={badge.src} alt={badge.alt} />
                    </a>
                  ) : (
                    <span key={badge.src} className="tech-badge" title={badge.alt}>
                      <img src={badge.src} alt={badge.alt} />
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="tech-stack__group">
              <h3>{text.technologiesGroups.frontend}</h3>
              <div className="tech-stack__badges">
                {TECH_BADGES.frontend.map((badge) => {
                  const docUrl = getTechnologyDocUrl(badge.alt)
                  return docUrl ? (
                    <a
                      key={badge.src}
                      href={docUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tech-badge"
                      title={badge.alt}
                    >
                      <img src={badge.src} alt={badge.alt} />
                    </a>
                  ) : (
                    <span key={badge.src} className="tech-badge" title={badge.alt}>
                      <img src={badge.src} alt={badge.alt} />
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="tech-stack__group">
              <h3>{text.technologiesGroups.backend}</h3>
              <div className="tech-stack__badges">
                {TECH_BADGES.backend.map((badge) => {
                  const docUrl = getTechnologyDocUrl(badge.alt)
                  return docUrl ? (
                    <a
                      key={badge.src}
                      href={docUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tech-badge"
                      title={badge.alt}
                    >
                      <img src={badge.src} alt={badge.alt} />
                    </a>
                  ) : (
                    <span key={badge.src} className="tech-badge" title={badge.alt}>
                      <img src={badge.src} alt={badge.alt} />
                    </span>
                  )
                })}
              </div>
            </div>
          </section>
        </div>
      </section>

      <div className="footer-curve" aria-hidden="true"></div>

      <footer className="site-footer">
        <div className="section-inner site-footer__inner">
          <div>
            <h2>{text.footer.title}</h2>
            <p>{text.footer.subtitle}</p>
          </div>

          <div className="site-footer__links">
            <a
              href="https://www.linkedin.com/in/alexssander-jose-de-oliveira-de-castro/"
              target="_blank"
              rel="noreferrer"
              aria-label={text.footer.linkedin}
              className="social-link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.11V21h-4v-5.64c0-1.35-.03-3.08-1.88-3.08-1.88 0-2.17 1.47-2.17 2.98V21h-4V9Z" />
              </svg>
            </a>

            <a
              href="https://github.com/AlexssanderCastro"
              target="_blank"
              rel="noreferrer"
              aria-label={text.footer.github}
              className="social-link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.4 7.86 10.92.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.97.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.3 1.19-3.11-.12-.3-.52-1.5.11-3.13 0 0 .97-.31 3.17 1.19a10.95 10.95 0 0 1 5.78 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.63.23 2.83.12 3.13.74.81 1.19 1.85 1.19 3.11 0 4.43-2.7 5.4-5.27 5.69.41.35.78 1.04.78 2.1v3.1c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default HomePage
