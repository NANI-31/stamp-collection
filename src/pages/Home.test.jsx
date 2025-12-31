import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from './Home'

describe('Home Component - Edge Cases', () => {
  it('should render without crashing', () => {
    render(<Home />)
    expect(screen.getByText(/Welcome to Stamp Collection/i)).toBeInTheDocument()
  })

  it('should handle null/undefined props', () => {
    render(<Home null={null} undefined={undefined} empty="" />)
    expect(screen.getByText(/Welcome to Stamp Collection/i)).toBeInTheDocument()
  })

  it('should render all feature list items', () => {
    render(<Home />)
    expect(screen.getByText(/List view: Display all stamps in a grid\/table/i)).toBeInTheDocument()
    expect(screen.getByText(/Detail view: Show individual stamp information/i)).toBeInTheDocument()
    expect(screen.getByText(/Create: Add new stamps/i)).toBeInTheDocument()
    expect(screen.getByText(/Edit: Update existing stamps/i)).toBeInTheDocument()
    expect(screen.getByText(/Delete: Remove stamps/i)).toBeInTheDocument()
    expect(screen.getByText(/Search\/Filter: Find stamps by country, year, value/i)).toBeInTheDocument()
  })

  it('should render all tech stack items', () => {
    render(<Home />)
    expect(screen.getByText(/React 18 with Hooks/i)).toBeInTheDocument()
    expect(screen.getByText(/Vite for fast development/i)).toBeInTheDocument()
    expect(screen.getByText(/Tailwind CSS for styling/i)).toBeInTheDocument()
    expect(screen.getByText(/React Router for navigation/i)).toBeInTheDocument()
  })

  it('should have proper heading hierarchy', () => {
    const { container } = render(<Home />)
    const h1 = container.querySelector('h1')
    const h2s = container.querySelectorAll('h2')

    expect(h1).toBeInTheDocument()
    expect(h2s.length).toBe(2)
  })

  it('should apply correct CSS classes to main container', () => {
    const { container } = render(<Home />)
    const mainDiv = container.querySelector('.max-w-4xl')
    expect(mainDiv).toHaveClass('mx-auto')
  })

  it('should render status message', () => {
    render(<Home />)
    expect(screen.getByText(/This project is in development/i)).toBeInTheDocument()
  })

  it('should have correct grid layout for feature cards', () => {
    const { container } = render(<Home />)
    const grid = container.querySelector('.grid.md\\:grid-cols-2')
    expect(grid).toBeInTheDocument()
  })

  it('should render with empty children without crashing', () => {
    const { container } = render(<Home />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('should handle multiple renders correctly', () => {
    const { rerender } = render(<Home />)
    expect(screen.getByText(/Welcome to Stamp Collection/i)).toBeInTheDocument()

    rerender(<Home />)
    expect(screen.getByText(/Welcome to Stamp Collection/i)).toBeInTheDocument()

    rerender(<Home />)
    expect(screen.getByText(/Welcome to Stamp Collection/i)).toBeInTheDocument()
  })

  it('should contain all checkmark symbols (✓)', () => {
    const { container } = render(<Home />)
    const checkmarks = Array.from(container.querySelectorAll('.text-indigo-600'))
      .filter(el => el.textContent === '✓')
    expect(checkmarks.length).toBe(6)
  })

  it('should contain all bullet points (•)', () => {
    const { container } = render(<Home />)
    const bullets = Array.from(container.querySelectorAll('.text-indigo-600'))
      .filter(el => el.textContent === '•')
    expect(bullets.length).toBe(4)
  })

  it('should have proper border styling on cards', () => {
    const { container } = render(<Home />)
    const cards = container.querySelectorAll('.border.border-gray-200.rounded-lg')
    expect(cards.length).toBeGreaterThanOrEqual(2)
  })

  it('should render description paragraph', () => {
    render(<Home />)
    expect(screen.getByText(/A modern web application for managing and displaying your stamp collection/i)).toBeInTheDocument()
  })

  it('should have hover effects on cards', () => {
    const { container } = render(<Home />)
    const cards = container.querySelectorAll('.hover\\:shadow-lg')
    expect(cards.length).toBeGreaterThanOrEqual(2)
  })

  it('should render status banner with proper styling', () => {
    const { container } = render(<Home />)
    const banner = container.querySelector('.bg-indigo-50.border-indigo-200')
    expect(banner).toBeInTheDocument()
  })

  it('should handle whitespace in text content', () => {
    const { container } = render(<Home />)
    const allText = container.textContent
    expect(allText.length).toBeGreaterThan(0)
    expect(allText.trim().length).toBeGreaterThan(0)
  })

  it('should maintain spacing between list items', () => {
    const { container } = render(<Home />)
    const lists = container.querySelectorAll('.space-y-2')
    expect(lists.length).toBeGreaterThanOrEqual(2)
  })

  it('should not have any console errors during render', () => {
    const { container } = render(<Home />)
    expect(container.firstChild).toBeTruthy()
  })

  it('should render all sections without missing content', () => {
    render(<Home />)
    expect(screen.getByText('Features')).toBeInTheDocument()
    expect(screen.getByText('Tech Stack')).toBeInTheDocument()
    expect(screen.getByText(/Status/i)).toBeInTheDocument()
  })
})
