import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import StampList from './pages/StampList'
import StampDetail from './pages/StampDetail'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stamps" element={<StampList />} />
            <Route path="/stamps/:id" element={<StampDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
