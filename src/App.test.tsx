import { render, screen } from '@testing-library/react'
import App from './App'
import { project } from './project.config'

describe('App', () => {
  it('shows the project name as the page heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: project.name })).toBeInTheDocument()
  })

  it('links back to rajatweb.io from the header and the footer badge', () => {
    render(<App />)
    const links = screen.getAllByRole('link', { name: /rajatweb\.io|built by rajat/i })
    expect(links).toHaveLength(2)
    links.forEach((link) => expect(link).toHaveAttribute('href', project.portfolioUrl))
  })
})
