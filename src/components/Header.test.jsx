import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import Header from './Header'

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Header Component - Edge Cases', () => {
  it('should render without crashing', () => {
    renderWithRouter(<Header />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('should handle null/undefined props gracefully', () => {
    renderWithRouter(<Header null={null} undefined={undefined} />)
    expect(screen.getByText('Stamp Collection')).toBeInTheDocument()
  })

  it('should render all navigation links', () => {
    renderWithRouter(<Header />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThanOrEqual(3)
  })

  it('should have correct href attributes for links', () => {
    renderWithRouter(<Header />)
    const homeLinks = screen.getAllByText('Home')
    expect(homeLinks[0].closest('a')).toHaveAttribute('href', '/')

    const stampsLink = screen.getByText('My Stamps')
    expect(stampsLink.closest('a')).toHaveAttribute('href', '/stamps')
  })

  it('should handle rapid clicks on navigation links', async () => {
    const user = userEvent.setup()
    renderWithRouter(<Header />)

    const homeLink = screen.getAllByText('Home')[0]

    await user.click(homeLink)
    await user.click(homeLink)
    await user.click(homeLink)

    expect(homeLink).toBeInTheDocument()
  })

  it('should apply correct CSS classes', () => {
    const { container } = renderWithRouter(<Header />)
    const header = container.querySelector('header')
    expect(header).toHaveClass('bg-indigo-600', 'text-white', 'shadow-lg')
  })

  it('should render logo link with correct styling', () => {
    renderWithRouter(<Header />)
    const logoLink = screen.getByText('Stamp Collection')
    expect(logoLink).toHaveClass('text-2xl', 'font-bold')
  })

  it('should handle empty text content in links', () => {
    const { container } = renderWithRouter(<Header />)
    const links = container.querySelectorAll('a')
    links.forEach(link => {
      expect(link.textContent.length).toBeGreaterThan(0)
    })
  })

  it('should maintain flex layout structure', () => {
    const { container } = renderWithRouter(<Header />)
    const flexContainer = container.querySelector('.flex.items-center.justify-between')
    expect(flexContainer).toBeInTheDocument()
  })

  it('should render navigation with proper spacing', () => {
    const { container } = renderWithRouter(<Header />)
    const navLinks = container.querySelector('.flex.space-x-6')
    expect(navLinks).toBeInTheDocument()
  })

  it('should handle hover states with CSS classes', () => {
    renderWithRouter(<Header />)
    const homeLink = screen.getAllByText('Home')[0]
    expect(homeLink).toHaveClass('hover:text-indigo-200', 'transition-colors')
  })

  it('should not break with multiple simultaneous renders', () => {
    const { rerender } = renderWithRouter(<Header />)
    expect(screen.getByText('Stamp Collection')).toBeInTheDocument()

    rerender(<BrowserRouter><Header /></BrowserRouter>)
    expect(screen.getByText('Stamp Collection')).toBeInTheDocument()

    rerender(<BrowserRouter><Header /></BrowserRouter>)
    expect(screen.getByText('Stamp Collection')).toBeInTheDocument()
  })

  it('should contain nav element', () => {
    const { container } = renderWithRouter(<Header />)
    expect(container.querySelector('nav')).toBeInTheDocument()
  })

  it('should have accessible role for header', () => {
    renderWithRouter(<Header />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('should render within container with proper classes', () => {
    const { container } = renderWithRouter(<Header />)
    const navContainer = container.querySelector('nav.container')
    expect(navContainer).toHaveClass('mx-auto', 'px-4', 'py-4')
  })

  it('should handle keyboard navigation', async () => {
    const user = userEvent.setup()
    renderWithRouter(<Header />)

    const firstLink = screen.getByText('Stamp Collection')
    firstLink.focus()

    expect(document.activeElement).toBe(firstLink)
  })
})
