import { BuiltByBadge } from './components/BuiltByBadge'
import { SiteHeader } from './components/SiteHeader'
import { project } from './project.config'

export default function App() {
  return (
    <div className="shell">
      <SiteHeader />
      <main className="main" id="main">
        <h1>{project.name}</h1>
        <p className="lead">{project.tagline}</p>
      </main>
      <BuiltByBadge />
    </div>
  )
}
