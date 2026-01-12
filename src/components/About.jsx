const About = () => {
  return (
    <div className="py-12 lg:py-20" id="about">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-left">
                <img className="w-full h-auto rounded" src="/images/about-1.jpg" alt="About" />
              </div>
              <div className="text-left">
                <img className="w-3/4 h-auto rounded mt-[25%]" src="/images/about-2.jpg" alt="About" />
              </div>
              <div className="text-right">
                <img className="w-3/4 h-auto rounded ml-auto" src="/images/about-3.jpg" alt="About" />
              </div>
              <div className="text-right">
                <img className="w-full h-auto rounded" src="/images/about-4.jpg" alt="About" />
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h5 className="section-title font-secondary text-left text-primary font-normal mb-2">About Us</h5>
            <h1 className="mb-4 text-4xl font-bold">
              Welcome to <i className="fa fa-utensils text-primary mr-2"></i>The Sizzle
            </h1>
            <p className="mb-4 text-gray-600">
              At The Sizzle Restaurant, we are committed to providing you with an exceptional dining experience. 
              Our passion for food and hospitality shines through in every dish we serve.
            </p>
            <p className="mb-4 text-gray-600">
              Located in the heart of Faizabad, we offer a diverse menu featuring both traditional and modern cuisine. 
              Whether you're looking for a casual meal or a special celebration, we have something for everyone.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="flex items-center border-l-4 border-primary pl-3">
                <h1 className="flex-shrink-0 text-5xl text-primary mb-0 font-bold">15</h1>
                <div className="pl-4">
                  <p className="mb-0 text-gray-600">Years of</p>
                  <h6 className="uppercase mb-0 font-semibold">Experience</h6>
                </div>
              </div>
              <div className="flex items-center border-l-4 border-primary pl-3">
                <h1 className="flex-shrink-0 text-5xl text-primary mb-0 font-bold">4.7</h1>
                <div className="pl-4">
                  <p className="mb-0 text-gray-600">Google</p>
                  <h6 className="uppercase mb-0 font-semibold">Rating</h6>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <h5 className="text-primary mb-3">Highlights</h5>
              <ul className="list-none pl-0 text-gray-600">
                <li className="mb-2"><i className="fa fa-check text-primary mr-2"></i>Live Music</li>
                <li className="mb-2"><i className="fa fa-check text-primary mr-2"></i>Rooftop Seating</li>
                <li className="mb-2"><i className="fa fa-check text-primary mr-2"></i>Sports Screening</li>
                <li className="mb-2"><i className="fa fa-check text-primary mr-2"></i>Family Friendly</li>
                <li className="mb-2"><i className="fa fa-check text-primary mr-2"></i>Free Wi-Fi & Parking</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
