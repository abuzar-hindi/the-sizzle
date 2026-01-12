const Services = () => {
  const services = [
    {
      icon: 'fa-music',
      title: 'Live Music',
      description: 'Enjoy your meal with live musical performances that create the perfect dining atmosphere.'
    },
    {
      icon: 'fa-building',
      title: 'Rooftop Seating',
      description: 'Experience dining under the stars with our beautiful rooftop seating area.'
    },
    {
      icon: 'fa-tv',
      title: 'Sports Screening',
      description: 'Watch your favorite sports events while enjoying delicious food and drinks.'
    },
    {
      icon: 'fa-utensils',
      title: 'Quality Food',
      description: 'We serve fresh, high-quality ingredients prepared by our expert chefs.'
    }
  ]

  return (
    <div className="py-12 lg:py-20" id="services">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h5 className="section-title font-secondary text-center text-primary font-normal mb-2">Services & Highlights</h5>
          <h1 className="mb-5 text-4xl font-bold">What We Offer</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="w-full">
              <div className="service-item rounded pt-3">
                <div className="p-6">
                  <i className={`fa ${service.icon} text-4xl text-primary mb-4`}></i>
                  <h5 className="mb-3 font-semibold">{service.title}</h5>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
