import { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed lg:absolute w-full top-0 left-0 z-[999] bg-dark lg:bg-transparent px-4 lg:px-12 py-3 lg:py-0">
      <div className="container mx-auto flex items-center justify-between">
        <a href="#" className="p-0" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
          <h1 className="text-primary m-0 text-2xl font-bold">
            <i className="fa fa-utensils mr-3"></i>The Sizzle
          </h1>
        </a>
        <button 
          className="lg:hidden border-0 p-0 text-white" 
          type="button" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="fa fa-bars text-white text-xl"></span>
        </button>
        <div className={`${isOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6 lg:ml-auto lg:border-0 border-t border-white/10 pt-4 lg:pt-0 mt-4 lg:mt-0 w-full lg:w-auto`}>
          <div className="flex flex-col lg:flex-row gap-0 lg:gap-6 w-full lg:w-auto">
            <a 
              href="#home" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
            >
              Home
            </a>
            <a 
              href="#about" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('about') }}
            >
              About
            </a>
            <a 
              href="#services" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('services') }}
            >
              Services
            </a>
            <a 
              href="#menu" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}
            >
              Menu
            </a>
            <a 
              href="#gallery" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('gallery') }}
            >
              Gallery
            </a>
            <a 
              href="#reviews" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('reviews') }}
            >
              Reviews
            </a>
            <a 
              href="#contact" 
              className="text-white uppercase text-sm font-medium py-2 lg:py-8 px-0 hover:text-primary transition-colors duration-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            >
              Contact
            </a>
          </div>
          <a 
            href="tel:+919236359327" 
            className="bg-primary text-white py-2 px-4 font-medium uppercase hover:opacity-90 transition-opacity duration-500 inline-block mt-2 lg:mt-0"
          >
            Call Now
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
