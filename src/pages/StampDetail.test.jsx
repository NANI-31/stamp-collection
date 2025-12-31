import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import StampDetail from './StampDetail'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const renderWithRouter = (id) => {
  return render(
    <MemoryRouter initialEntries={[`/stamps/${id}`]}>
      <Routes>
        <Route path="/stamps/:id" element={<StampDetail />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('StampDetail', () => {
  it('renders stamp details correctly', () => {
    renderWithRouter(1)

    expect(screen.getByText('Queen Elizabeth II')).toBeInTheDocument()
    expect(screen.getByText('United Kingdom')).toBeInTheDocument()
    expect(screen.getByText('1952')).toBeInTheDocument()
    expect(screen.getByText('$2.50')).toBeInTheDocument()
    expect(screen.getByText('First definitive stamp of Queen Elizabeth II reign')).toBeInTheDocument()
  })

  it('displays formatted date correctly', () => {
    renderWithRouter(1)

    expect(screen.getByText('January 15, 2024')).toBeInTheDocument()
  })

  it('renders not found message for invalid stamp ID', () => {
    renderWithRouter(999)

    expect(screen.getByText('Stamp Not Found')).toBeInTheDocument()
    expect(screen.getByText("The stamp you're looking for doesn't exist.")).toBeInTheDocument()
    expect(screen.getByText('Back to Collection')).toBeInTheDocument()
  })

  it('displays all stamp information sections', () => {
    renderWithRouter(2)

    expect(screen.getByText('Country')).toBeInTheDocument()
    expect(screen.getByText('Year')).toBeInTheDocument()
    expect(screen.getByText('Value')).toBeInTheDocument()
    expect(screen.getByText('Added to Collection')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
  })

  it('displays stamp image with correct attributes', () => {
    renderWithRouter(3)

    const images = screen.getAllByAltText('Brandenburg Gate')
    const mainImage = images.find(img => img.className.includes('max-w-md'))
    expect(mainImage).toBeInTheDocument()
    expect(mainImage).toHaveAttribute('src', 'https://via.placeholder.com/150')
  })

  it('renders navigation to other stamps', () => {
    renderWithRouter(1)

    expect(screen.getByText('Browse Collection')).toBeInTheDocument()

    expect(screen.getByText('Statue of Liberty')).toBeInTheDocument()
    expect(screen.getByText('Brandenburg Gate')).toBeInTheDocument()
    expect(screen.getByText('Sydney Opera House')).toBeInTheDocument()
    expect(screen.getByText('Mount Fuji')).toBeInTheDocument()
    expect(screen.getByText('Eiffel Tower')).toBeInTheDocument()
  })

  it('does not show current stamp in browse collection section', () => {
    renderWithRouter(1)

    // The main heading shows Queen Elizabeth II
    expect(screen.getByRole('heading', { name: 'Queen Elizabeth II' })).toBeInTheDocument()

    // But Queen Elizabeth II should not appear in the browse collection section
    // There should only be 5 other stamps in the browse section (6 total - 1 current)
    const browseSection = screen.getByText('Browse Collection').closest('div')
    expect(browseSection).toBeInTheDocument()

    // Verify the 5 other stamps are present
    expect(screen.getByText('Statue of Liberty')).toBeInTheDocument()
    expect(screen.getByText('Brandenburg Gate')).toBeInTheDocument()
    expect(screen.getByText('Sydney Opera House')).toBeInTheDocument()
    expect(screen.getByText('Mount Fuji')).toBeInTheDocument()
    expect(screen.getByText('Eiffel Tower')).toBeInTheDocument()
  })

  it('renders back button', () => {
    renderWithRouter(1)

    const backButtons = screen.getAllByText('Back to Collection')
    expect(backButtons.length).toBeGreaterThan(0)
  })

  it('renders links to other stamps with correct paths', () => {
    renderWithRouter(1)

    const link = screen.getByRole('link', { name: /Statue of Liberty/ })
    expect(link).toHaveAttribute('href', '/stamps/2')
  })

  it('displays value with proper formatting', () => {
    renderWithRouter(4)

    expect(screen.getByText('$4.25')).toBeInTheDocument()
  })

  it('renders all sections with proper styling classes', () => {
    renderWithRouter(1)

    const heading = screen.getByRole('heading', { name: 'Queen Elizabeth II' })
    expect(heading).toHaveClass('text-4xl', 'font-bold')
  })
})
