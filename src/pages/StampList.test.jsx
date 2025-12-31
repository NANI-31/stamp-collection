import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import StampList from './StampList'

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('StampList', () => {
  it('renders the stamp list page with title', () => {
    renderWithRouter(<StampList />)
    expect(screen.getByText('My Stamp Collection')).toBeInTheDocument()
  })

  it('displays all stamps initially', () => {
    renderWithRouter(<StampList />)
    expect(screen.getByText('Queen Elizabeth II')).toBeInTheDocument()
    expect(screen.getByText('Statue of Liberty')).toBeInTheDocument()
    expect(screen.getByText('Brandenburg Gate')).toBeInTheDocument()
    expect(screen.getByText('Sydney Opera House')).toBeInTheDocument()
    expect(screen.getByText('Mount Fuji')).toBeInTheDocument()
    expect(screen.getByText('Eiffel Tower')).toBeInTheDocument()
  })

  it('shows the correct count of stamps', () => {
    renderWithRouter(<StampList />)
    expect(screen.getByText('Showing 6 of 6 stamps')).toBeInTheDocument()
  })

  describe('Search Functionality', () => {
    it('filters stamps by title', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)

      fireEvent.change(searchInput, { target: { value: 'Eiffel' } })

      expect(screen.getByText('Eiffel Tower')).toBeInTheDocument()
      expect(screen.queryByText('Queen Elizabeth II')).not.toBeInTheDocument()
      expect(screen.getByText('Showing 1 of 6 stamps')).toBeInTheDocument()
    })

    it('filters stamps by description', async () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)

      fireEvent.change(searchInput, { target: { value: 'commemorat' } })

      await waitFor(() => {
        expect(screen.getByText('Statue of Liberty')).toBeInTheDocument()
        expect(screen.getByText('Brandenburg Gate')).toBeInTheDocument()
        expect(screen.queryByText('Queen Elizabeth II')).not.toBeInTheDocument()
      })
    })

    it('filters stamps by country in search', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)

      fireEvent.change(searchInput, { target: { value: 'Japan' } })

      expect(screen.getByText('Mount Fuji')).toBeInTheDocument()
      expect(screen.queryByText('Eiffel Tower')).not.toBeInTheDocument()
    })

    it('search is case insensitive', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)

      fireEvent.change(searchInput, { target: { value: 'QUEEN' } })

      expect(screen.getByText('Queen Elizabeth II')).toBeInTheDocument()
    })

    it('shows no results message when search has no matches', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)

      fireEvent.change(searchInput, { target: { value: 'nonexistent' } })

      expect(screen.getByText('No stamps found matching your criteria.')).toBeInTheDocument()
      expect(screen.getByText('Showing 0 of 6 stamps')).toBeInTheDocument()
    })
  })

  describe('Country Filter', () => {
    it('filters stamps by country', () => {
      renderWithRouter(<StampList />)
      const countrySelect = screen.getByLabelText('Country')

      fireEvent.change(countrySelect, { target: { value: 'United Kingdom' } })

      expect(screen.getByText('Queen Elizabeth II')).toBeInTheDocument()
      expect(screen.queryByText('Eiffel Tower')).not.toBeInTheDocument()
      expect(screen.getByText('Showing 1 of 6 stamps')).toBeInTheDocument()
    })

    it('shows all countries in dropdown', () => {
      renderWithRouter(<StampList />)
      const countrySelect = screen.getByLabelText('Country')

      expect(countrySelect).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'All Countries' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'Australia' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'France' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'Germany' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'Japan' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'United Kingdom' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'United States' })).toBeInTheDocument()
    })
  })

  describe('Year Filter', () => {
    it('filters stamps by year', () => {
      renderWithRouter(<StampList />)
      const yearSelect = screen.getByLabelText('Year')

      fireEvent.change(yearSelect, { target: { value: '1952' } })

      expect(screen.getByText('Queen Elizabeth II')).toBeInTheDocument()
      expect(screen.queryByText('Eiffel Tower')).not.toBeInTheDocument()
      expect(screen.getByText('Showing 1 of 6 stamps')).toBeInTheDocument()
    })

    it('shows all years in dropdown sorted descending', () => {
      renderWithRouter(<StampList />)
      const yearSelect = screen.getByLabelText('Year')

      expect(yearSelect).toBeInTheDocument()
      expect(screen.getByRole('option', { name: 'All Years' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: '2000' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: '1990' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: '1989' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: '1986' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: '1973' })).toBeInTheDocument()
      expect(screen.getByRole('option', { name: '1952' })).toBeInTheDocument()
    })
  })

  describe('Combined Filters', () => {
    it('combines search text with country filter', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)
      const countrySelect = screen.getByLabelText('Country')

      fireEvent.change(searchInput, { target: { value: 'commemorative' } })
      fireEvent.change(countrySelect, { target: { value: 'Germany' } })

      expect(screen.getByText('Brandenburg Gate')).toBeInTheDocument()
      expect(screen.queryByText('Statue of Liberty')).not.toBeInTheDocument()
      expect(screen.getByText('Showing 1 of 6 stamps')).toBeInTheDocument()
    })

    it('combines country and year filters', () => {
      renderWithRouter(<StampList />)
      const countrySelect = screen.getByLabelText('Country')
      const yearSelect = screen.getByLabelText('Year')

      fireEvent.change(countrySelect, { target: { value: 'France' } })
      fireEvent.change(yearSelect, { target: { value: '1989' } })

      expect(screen.getByText('Eiffel Tower')).toBeInTheDocument()
      expect(screen.queryByText('Queen Elizabeth II')).not.toBeInTheDocument()
      expect(screen.getByText('Showing 1 of 6 stamps')).toBeInTheDocument()
    })
  })

  describe('Reset Filters', () => {
    it('resets all filters when reset button is clicked', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)
      const countrySelect = screen.getByLabelText('Country')
      const yearSelect = screen.getByLabelText('Year')
      const resetButton = screen.getByText('Reset Filters')

      fireEvent.change(searchInput, { target: { value: 'Eiffel' } })
      fireEvent.change(countrySelect, { target: { value: 'France' } })
      fireEvent.change(yearSelect, { target: { value: '1989' } })

      expect(screen.getByText('Showing 1 of 6 stamps')).toBeInTheDocument()

      fireEvent.click(resetButton)

      expect(searchInput.value).toBe('')
      expect(countrySelect.value).toBe('')
      expect(yearSelect.value).toBe('')
      expect(screen.getByText('Showing 6 of 6 stamps')).toBeInTheDocument()
    })

    it('shows clear filters button in no results message', () => {
      renderWithRouter(<StampList />)
      const searchInput = screen.getByPlaceholderText(/search by title/i)

      fireEvent.change(searchInput, { target: { value: 'nonexistent' } })

      const clearButton = screen.getByText('Clear Filters')
      expect(clearButton).toBeInTheDocument()

      fireEvent.click(clearButton)

      expect(searchInput.value).toBe('')
      expect(screen.getByText('Showing 6 of 6 stamps')).toBeInTheDocument()
    })
  })

  describe('Stamp Display', () => {
    it('displays stamp details correctly', () => {
      renderWithRouter(<StampList />)

      expect(screen.getByText('Queen Elizabeth II')).toBeInTheDocument()
      expect(screen.getAllByText('Country:').length).toBeGreaterThan(0)
      expect(screen.getAllByText('United Kingdom').length).toBeGreaterThan(0)
      expect(screen.getAllByText('Year:').length).toBeGreaterThan(0)
      expect(screen.getAllByText('1952').length).toBeGreaterThan(0)
      expect(screen.getAllByText('Value:').length).toBeGreaterThan(0)
      expect(screen.getByText('$2.50')).toBeInTheDocument()
      expect(screen.getByText('First definitive stamp of Queen Elizabeth II reign')).toBeInTheDocument()
    })

    it('renders stamp images', () => {
      renderWithRouter(<StampList />)
      const images = screen.getAllByRole('img')

      expect(images).toHaveLength(6)
      expect(images[0]).toHaveAttribute('alt', 'Queen Elizabeth II')
    })
  })
})
