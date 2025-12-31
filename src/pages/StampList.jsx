import { useState, useMemo } from 'react'

const mockStamps = [
  {
    id: 1,
    title: 'Queen Elizabeth II',
    year: 1952,
    country: 'United Kingdom',
    value: 2.50,
    description: 'First definitive stamp of Queen Elizabeth II reign',
    image_url: 'https://via.placeholder.com/150',
    created_at: '2024-01-15'
  },
  {
    id: 2,
    title: 'Statue of Liberty',
    year: 1986,
    country: 'United States',
    value: 5.00,
    description: 'Commemorative stamp for 100 years of the Statue of Liberty',
    image_url: 'https://via.placeholder.com/150',
    created_at: '2024-01-16'
  },
  {
    id: 3,
    title: 'Brandenburg Gate',
    year: 1990,
    country: 'Germany',
    value: 3.75,
    description: 'German reunification commemorative stamp',
    image_url: 'https://via.placeholder.com/150',
    created_at: '2024-01-17'
  },
  {
    id: 4,
    title: 'Sydney Opera House',
    year: 1973,
    country: 'Australia',
    value: 4.25,
    description: 'Opening of the Sydney Opera House',
    image_url: 'https://via.placeholder.com/150',
    created_at: '2024-01-18'
  },
  {
    id: 5,
    title: 'Mount Fuji',
    year: 2000,
    country: 'Japan',
    value: 3.50,
    description: 'Famous Mount Fuji landscape series',
    image_url: 'https://via.placeholder.com/150',
    created_at: '2024-01-19'
  },
  {
    id: 6,
    title: 'Eiffel Tower',
    year: 1989,
    country: 'France',
    value: 4.00,
    description: 'Centennial of the Eiffel Tower',
    image_url: 'https://via.placeholder.com/150',
    created_at: '2024-01-20'
  }
]

function StampList() {
  const [searchText, setSearchText] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('')
  const [selectedYear, setSelectedYear] = useState('')

  // Get unique countries and years for filter dropdowns
  const countries = useMemo(() => {
    const uniqueCountries = [...new Set(mockStamps.map(stamp => stamp.country))]
    return uniqueCountries.sort()
  }, [])

  const years = useMemo(() => {
    const uniqueYears = [...new Set(mockStamps.map(stamp => stamp.year))]
    return uniqueYears.sort((a, b) => b - a)
  }, [])

  // Filter stamps based on search text and selected filters
  const filteredStamps = useMemo(() => {
    return mockStamps.filter(stamp => {
      const matchesSearch = searchText === '' ||
        stamp.title.toLowerCase().includes(searchText.toLowerCase()) ||
        stamp.description.toLowerCase().includes(searchText.toLowerCase()) ||
        stamp.country.toLowerCase().includes(searchText.toLowerCase())

      const matchesCountry = selectedCountry === '' || stamp.country === selectedCountry
      const matchesYear = selectedYear === '' || stamp.year.toString() === selectedYear

      return matchesSearch && matchesCountry && matchesYear
    })
  }, [searchText, selectedCountry, selectedYear])

  const handleResetFilters = () => {
    setSearchText('')
    setSelectedCountry('')
    setSelectedYear('')
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Stamp Collection</h1>

        {/* Search and Filter Section */}
        <div className="space-y-4">
          {/* Search Input */}
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search by title, description, or country..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
            />
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Country Filter */}
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <select
                id="country"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
              >
                <option value="">All Countries</option>
                {countries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                Year
              </label>
              <select
                id="year"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
              >
                <option value="">All Years</option>
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <button
                onClick={handleResetFilters}
                className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredStamps.length} of {mockStamps.length} stamps
        </div>
      </div>

      {/* Stamps Grid */}
      {filteredStamps.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 text-lg">No stamps found matching your criteria.</p>
          <button
            onClick={handleResetFilters}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStamps.map(stamp => (
            <div key={stamp.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={stamp.image_url}
                alt={stamp.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{stamp.title}</h3>
                <div className="space-y-1 text-sm text-gray-600 mb-3">
                  <p><span className="font-medium">Country:</span> {stamp.country}</p>
                  <p><span className="font-medium">Year:</span> {stamp.year}</p>
                  <p><span className="font-medium">Value:</span> ${stamp.value.toFixed(2)}</p>
                </div>
                <p className="text-gray-600 text-sm">{stamp.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default StampList
