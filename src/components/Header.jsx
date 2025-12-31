import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-indigo-600 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold hover:text-indigo-200 transition-colors">
            Stamp Collection
          </Link>
          <div className="flex space-x-6">
            <Link
              to="/"
              className="hover:text-indigo-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/stamps"
              className="hover:text-indigo-200 transition-colors font-medium"
            >
              My Stamps
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
