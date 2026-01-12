const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="relative" id="home">
      <div className="bg-dark py-12 lg:py-20 mb-12" style={{
        background: 'linear-gradient(rgba(15, 23, 43, .9), rgba(15, 23, 43, .9)), url(/images/bg-hero.jpg)',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover'
      }}>
        <div className="container mx-auto my-12 lg:my-20 py-12 lg:py-20">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl lg:text-7xl text-white mb-4 font-bold leading-tight">
                Welcome to<br />
                <span className="text-primary">The Sizzle Restaurant</span>
              </h1>
              <p className="text-white mb-8 pb-2 text-lg">
                Experience authentic flavors and warm hospitality at The Sizzle Restaurant. 
                Located in the heart of Faizabad, we bring you the finest culinary experiences 
                with a perfect blend of traditional and modern cuisine.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <a 
                  href="tel:+919236359327" 
                  className="bg-primary text-white py-3 px-5 font-medium uppercase hover:opacity-90 transition-opacity duration-500 inline-block"
                >
                  Call Now
                </a>
                <button 
                  onClick={() => scrollToSection('menu')}
                  className="bg-primary text-white py-3 px-5 font-medium uppercase hover:opacity-90 transition-opacity duration-500 inline-block"
                >
                  View Menu
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 text-center lg:text-right overflow-hidden">
              <img className="max-w-full h-auto hero-img-rotate" src="/images/hero.png" alt="Restaurant Hero" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
