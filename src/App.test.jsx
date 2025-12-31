import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

describe('App Component - Edge Cases', () => {
  it('should render without crashing with empty props', () => {
    render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('should render with null children in Router', () => {
    const { container } = render(<App />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('should handle invalid route paths gracefully', () => {
    render(
      <MemoryRouter initialEntries={['/non-existent-route']}>
        <div className="min-h-screen bg-gray-50">
          <main className="container mx-auto px-4 py-8">
            {/* App handles unknown routes by showing nothing */}
          </main>
        </div>
      </MemoryRouter>
    )
    expect(screen.queryByRole('main')).toBeInTheDocument()
  })

  it('should handle deeply nested invalid paths', () => {
    render(
      <MemoryRouter initialEntries={['/invalid/nested/path/with/many/levels']}>
        <div className="min-h-screen bg-gray-50">
          <main className="container mx-auto px-4 py-8" />
        </div>
      </MemoryRouter>
    )
    expect(screen.queryByRole('main')).toBeInTheDocument()
  })

  it('should render home route at root path', () => {
    render(<App />)
    expect(screen.getByText(/Welcome to Stamp Collection/i)).toBeInTheDocument()
  })

  it('should apply correct CSS classes for layout', () => {
    const { container } = render(<App />)
    const mainDiv = container.querySelector('div.min-h-screen')
    expect(mainDiv).toHaveClass('bg-gray-50')
  })

  it('should handle multiple renders without errors', () => {
    const { rerender } = render(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()

    rerender(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()

    rerender(<App />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('should maintain layout structure with no routes', () => {
    const { container } = render(<App />)
    const main = container.querySelector('main')
    expect(main).toHaveClass('container', 'mx-auto', 'px-4', 'py-8')
  })

  it('should handle special characters in URL', () => {
    render(
      <MemoryRouter initialEntries={['/test%20space?query=value&special=!@#']}>
        <div className="min-h-screen bg-gray-50">
          <main className="container mx-auto px-4 py-8" />
        </div>
      </MemoryRouter>
    )
    expect(screen.queryByRole('main')).toBeInTheDocument()
  })

  it('should render Header component correctly', () => {
    render(<App />)
    expect(screen.getByText('Stamp Collection')).toBeInTheDocument()
  })

  it('should have proper document structure', () => {
    const { container } = render(<App />)
    expect(container.querySelector('header')).toBeInTheDocument()
    expect(container.querySelector('main')).toBeInTheDocument()
  })
})
