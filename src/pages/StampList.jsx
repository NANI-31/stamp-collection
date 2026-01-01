import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { mockStamps } from "../data/mockStamps";

function StampList() {
  const [searchText, setSearchText] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");

  // Get unique countries and years for filter dropdowns
  const countries = useMemo(() => {
    const uniqueCountries = [
      ...new Set(mockStamps.map((stamp) => stamp.country)),
    ];
    return uniqueCountries.sort();
  }, []);

  const years = useMemo(() => {
    const uniqueYears = [...new Set(mockStamps.map((stamp) => stamp.year))];
    return uniqueYears.sort((a, b) => b - a);
  }, []);

  // Filter stamps based on search text and selected filters
  const filteredStamps = useMemo(() => {
    return mockStamps.filter((stamp) => {
      const matchesSearch =
        searchText === "" ||
        stamp.title.toLowerCase().includes(searchText.toLowerCase()) ||
        stamp.description.toLowerCase().includes(searchText.toLowerCase()) ||
        stamp.country.toLowerCase().includes(searchText.toLowerCase());

      const matchesCountry =
        selectedCountry === "" || stamp.country === selectedCountry;
      const matchesYear =
        selectedYear === "" || stamp.year.toString() === selectedYear;

      return matchesSearch && matchesCountry && matchesYear;
    });
  }, [searchText, selectedCountry, selectedYear]);

  // Sort filtered stamps
  const sortedAndFilteredStamps = useMemo(() => {
    const sorted = [...filteredStamps];

    sorted.sort((a, b) => {
      let compareValue = 0;

      switch (sortBy) {
        case "title":
          compareValue = a.title.localeCompare(b.title);
          break;
        case "year":
          compareValue = a.year - b.year;
          break;
        case "country":
          compareValue = a.country.localeCompare(b.country);
          break;
        case "value":
          compareValue = a.value - b.value;
          break;
        case "id":
        default:
          compareValue = a.id - b.id;
          break;
      }

      return sortOrder === "asc" ? compareValue : -compareValue;
    });

    return sorted;
  }, [filteredStamps, sortBy, sortOrder]);

  const handleResetFilters = () => {
    setSearchText("");
    setSelectedCountry("");
    setSelectedYear("");
    setSortBy("id");
    setSortOrder("asc");
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          My Stamp Collection
        </h1>

        {/* Search and Filter Section */}
        <div className="space-y-4">
          {/* Search Input */}
          <div>
            <label
              htmlFor="search"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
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
              <label
                htmlFor="country"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Country
              </label>
              <select
                id="country"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
              >
                <option value="">All Countries</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div>
              <label
                htmlFor="year"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Year
              </label>
              <select
                id="year"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
              >
                <option value="">All Years</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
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

          {/* Sorting Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Sort By */}
            <div>
              <label
                htmlFor="sortBy"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Sort By
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
              >
                <option value="id">Default (ID)</option>
                <option value="title">Name</option>
                <option value="year">Date (Year)</option>
                <option value="country">Country</option>
                <option value="value">Value</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label
                htmlFor="sortOrder"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Sort Order
              </label>
              <select
                id="sortOrder"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {sortedAndFilteredStamps.length} of {mockStamps.length} stamps
        </div>
      </div>

      {/* Stamps Grid */}
      {sortedAndFilteredStamps.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 text-lg">
            No stamps found matching your criteria.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedAndFilteredStamps.map((stamp) => (
            <div
              key={stamp.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src={stamp.image_url}
                alt={stamp.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {stamp.title}
                </h3>
                <div className="space-y-1 text-sm text-gray-600 mb-3">
                  <p>
                    <span className="font-medium">Country:</span>{" "}
                    {stamp.country}
                  </p>
                  <p>
                    <span className="font-medium">Year:</span> {stamp.year}
                  </p>
                  <p>
                    <span className="font-medium">Value:</span> $
                    {stamp.value.toFixed(2)}
                  </p>
                </div>
                <p className="text-gray-600 text-sm">{stamp.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StampList;
