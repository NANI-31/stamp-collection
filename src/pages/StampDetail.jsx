import { useParams, Link, useNavigate } from 'react-router-dom'
import { mockStamps } from '../data/mockStamps'

function StampDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const stamp = mockStamps.find(s => s.id === parseInt(id))

  if (!stamp) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Stamp Not Found</h1>
          <p className="text-gray-600 mb-6">The stamp you're looking for doesn't exist.</p>
          <Link
            to="/stamps"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium"
          >
            Back to Collection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/stamps')}
          className="flex items-center text-indigo-600 hover:text-indigo-700 transition-colors font-medium"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Collection
        </button>
      </div>

      {/* Stamp Detail Card */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Image Section */}
          <div className="flex items-center justify-center">
            <img
              src={stamp.image_url}
              alt={stamp.title}
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">{stamp.title}</h1>

            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-3">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Country
                </h2>
                <p className="text-xl text-gray-800">{stamp.country}</p>
              </div>

              <div className="border-b border-gray-200 pb-3">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Year
                </h2>
                <p className="text-xl text-gray-800">{stamp.year}</p>
              </div>

              <div className="border-b border-gray-200 pb-3">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Value
                </h2>
                <p className="text-xl text-gray-800 font-semibold text-indigo-600">
                  ${stamp.value.toFixed(2)}
                </p>
              </div>

              <div className="border-b border-gray-200 pb-3">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Added to Collection
                </h2>
                <p className="text-xl text-gray-800">
                  {new Date(stamp.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>

              <div className="pt-2">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed">{stamp.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation to Other Stamps */}
      <div className="mt-6 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Browse Collection</h2>
        <div className="flex flex-wrap gap-4">
          {mockStamps
            .filter(s => s.id !== stamp.id)
            .map(s => (
              <Link
                key={s.id}
                to={`/stamps/${s.id}`}
                className="flex-1 min-w-[200px] p-4 border border-gray-200 rounded-md hover:border-indigo-500 hover:shadow-md transition-all"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={s.image_url}
                    alt={s.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-800 truncate">{s.title}</h3>
                    <p className="text-sm text-gray-500">{s.country}, {s.year}</p>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}

export default StampDetail
