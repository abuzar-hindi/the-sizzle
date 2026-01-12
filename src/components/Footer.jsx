const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="w-full bg-dark text-white pt-12 mt-12">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 className="section-title font-secondary text-left text-primary font-normal mb-4">Company</h4>
            <a 
              href="#about" 
              className="block text-white hover:text-primary transition-colors duration-300 mb-2"
              onClick={(e) => { e.preventDefault(); scrollToSection('about') }}
            >
              About Us
            </a>
            <a 
              href="#contact" 
              className="block text-white hover:text-primary transition-colors duration-300 mb-2"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            >
              Contact Us
            </a>
            <a 
              href="#menu" 
              className="block text-white hover:text-primary transition-colors duration-300 mb-2"
              onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}
            >
              Menu
            </a>
            <a href="#" className="block text-white hover:text-primary transition-colors duration-300 mb-2">
              Privacy Policy
            </a>
            <a href="#" className="block text-white hover:text-primary transition-colors duration-300 mb-2">
              Terms & Condition
            </a>
          </div>
          <div>
            <h4 className="section-title font-secondary text-left text-primary font-normal mb-4">Contact</h4>
            <p className="mb-2 text-sm">
              <i className="fa fa-map-marker-alt mr-3 text-primary"></i>
              4106/4110, Opposite BSNL Office,<br />
              Civil Line, Faizabad,<br />
              Uttar Pradesh 224001
            </p>
            <p className="mb-2">
              <i className="fa fa-phone-alt mr-3 text-primary"></i>
              <a href="tel:+919236359327" className="text-white hover:text-primary">+91 92363 59327</a>
            </p>
            <p className="mb-2">
              <i className="fa fa-star mr-3 text-primary"></i>
              <strong>4.7 ⭐</strong> (23 reviews)
            </p>
            <p className="mb-4">
              <i className="fa fa-rupee-sign mr-3 text-primary"></i>
              Price Range: ₹400–600 per person
            </p>
            <div className="flex gap-2 pt-2">
              <a className="w-9 h-9 flex items-center justify-center rounded-full border border-white text-white hover:text-primary hover:border-primary transition-colors duration-300" href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="w-9 h-9 flex items-center justify-center rounded-full border border-white text-white hover:text-primary hover:border-primary transition-colors duration-300" href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a className="w-9 h-9 flex items-center justify-center rounded-full border border-white text-white hover:text-primary hover:border-primary transition-colors duration-300" href="#">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="section-title font-secondary text-left text-primary font-normal mb-4">Opening Hours</h4>
            <h5 className="text-white font-normal mb-2">Monday - Saturday</h5>
            <p className="mb-3">09:00 AM - 09:00 PM</p>
            <h5 className="text-white font-normal mb-2">Sunday</h5>
            <p className="mb-3">10:00 AM - 08:00 PM</p>
            <div className="mt-4">
              <h6 className="text-white font-normal mb-2">Dining Options:</h6>
              <p className="mb-1 text-sm">Breakfast • Brunch • Lunch</p>
              <p className="mb-1 text-sm">Dinner • Dessert • Catering</p>
            </div>
          </div>
          <div>
            <h4 className="section-title font-secondary text-left text-primary font-normal mb-4">Newsletter</h4>
            <p className="mb-3 text-sm">Subscribe to our newsletter for updates and special offers.</p>
            <div className="relative max-w-md mx-auto">
              <input 
                className="w-full py-3 pl-4 pr-24 border-2 border-primary text-gray-900 focus:outline-none" 
                type="email" 
                placeholder="Your email"
              />
              <button 
                type="button" 
                className="absolute top-0 right-0 mt-2 mr-2 bg-primary text-white py-2 px-4 font-medium uppercase hover:opacity-90 transition-opacity duration-500"
              >
                SignUp
              </button>
            </div>
            <div className="mt-4">
              <h6 className="text-white font-normal mb-2">Highlights:</h6>
              <p className="mb-1 text-sm">
                <i className="fa fa-check text-primary mr-2"></i>Live Music
              </p>
              <p className="mb-1 text-sm">
                <i className="fa fa-check text-primary mr-2"></i>Rooftop Seating
              </p>
              <p className="mb-1 text-sm">
                <i className="fa fa-check text-primary mr-2"></i>Sports Screening
              </p>
              <p className="mb-1 text-sm">
                <i className="fa fa-check text-primary mr-2"></i>Family Friendly
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto">
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="mb-0 text-sm">
                &copy; <a className="border-b border-primary text-white hover:text-primary" href="#">The Sizzle Restaurant</a>, All Right Reserved.
              </p>
            </div>
            <div className="flex gap-4 text-center md:text-right">
              <a href="#home" className="text-white hover:text-primary text-sm pr-4 border-r border-white/10" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
                Home
              </a>
              <a href="#menu" className="text-white hover:text-primary text-sm pr-4 border-r border-white/10" onClick={(e) => { e.preventDefault(); scrollToSection('menu') }}>
                Menu
              </a>
              <a href="#contact" className="text-white hover:text-primary text-sm" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
