import { useEffect, useState } from 'react'
import Home from './pages/Home'

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="bg-white p-0">
      <Home />
      {showBackToTop && (
        <button 
          onClick={scrollToTop} 
          className="fixed bottom-6 right-6 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity duration-500 z-50"
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}
    </div>
  )
}

export default App
