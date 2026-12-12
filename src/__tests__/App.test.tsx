import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { projects } from '../data/portfolio'

describe('portfolio home page', () => {
  it('renders the owner name and project section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /builds for the web/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /selected work/i })).toBeInTheDocument()
  })

  it('renders a card for every project in the data file', () => {
    render(<App />)
    for (const project of projects) {
      expect(screen.getAllByText(project.title).length).toBeGreaterThan(0)
    }
  })
})
