import { project } from '../project.config'

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-header__back" href={project.portfolioUrl}>
        <span aria-hidden="true">←</span> rajatweb.io
      </a>
      <span className="site-header__name">{project.name}</span>
      <a className="site-header__link" href={project.repoUrl} rel="noopener">
        Source
      </a>
    </header>
  )
}
