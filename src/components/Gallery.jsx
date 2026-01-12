const Gallery = () => {
  const galleryImages = [
    '/img/about-1.jpg',
    '/img/about-2.jpg',
    '/img/about-3.jpg',
    '/img/about-4.jpg',
    '/img/menu-1.jpg',
    '/img/menu-2.jpg',
    '/img/menu-3.jpg',
    '/img/menu-4.jpg',
    '/img/menu-5.jpg',
    '/img/menu-6.jpg',
    '/img/menu-7.jpg',
    '/img/menu-8.jpg'
  ]

  return (
    <div className="py-12 lg:py-20" id="gallery">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h5 className="section-title font-secondary text-center text-primary font-normal mb-2">Our Gallery</h5>
          <h1 className="mb-5 text-4xl font-bold">Food & Ambiance</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="w-full">
              <div className="overflow-hidden rounded">
                <img 
                  className="w-full h-72 object-cover transition-transform duration-500 hover:scale-110" 
                  src={image} 
                  alt={`Gallery ${index + 1}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery
