function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Stamp Collection
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          A modern web application for managing and displaying your stamp collection.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Features
            </h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">✓</span>
                List view: Display all stamps in a grid/table
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">✓</span>
                Detail view: Show individual stamp information
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">✓</span>
                Create: Add new stamps
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">✓</span>
                Edit: Update existing stamps
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">✓</span>
                Delete: Remove stamps
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">✓</span>
                Search/Filter: Find stamps by country, year, value
              </li>
            </ul>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Tech Stack
            </h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">•</span>
                React 18 with Hooks
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">•</span>
                Vite for fast development
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">•</span>
                Tailwind CSS for styling
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">•</span>
                React Router for navigation
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <p className="text-indigo-800">
            <strong>Status:</strong> This project is in development. More features coming soon!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
