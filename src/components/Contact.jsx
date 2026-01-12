const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
  }

  return (
    <div className="py-12 lg:py-20" id="contact">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h5 className="section-title font-secondary text-center text-primary font-normal mb-2">Contact Us</h5>
          <h1 className="mb-5 text-4xl font-bold">Contact For Any Query</h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="p-4 bg-gray-50 rounded">
                  <h5 className="section-title font-secondary font-normal text-primary mb-3">Address</h5>
                  <p className="mb-0 text-sm">
                    <i className="fa fa-map-marker-alt text-primary mr-2"></i>
                    4106/4110, Opposite BSNL Office,<br />
                    Civil Line, Faizabad,<br />
                    Uttar Pradesh 224001
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="p-4 bg-gray-50 rounded">
                  <h5 className="section-title font-secondary font-normal text-primary mb-3">Phone</h5>
                  <p className="mb-0">
                    <i className="fa fa-phone-alt text-primary mr-2"></i>
                    <a href="tel:+919236359327" className="text-gray-900 hover:text-primary">+91 92363 59327</a>
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="p-4 bg-gray-50 rounded">
                  <h5 className="section-title font-secondary font-normal text-primary mb-3">Service Options</h5>
                  <p className="mb-1 text-sm">
                    <i className="fa fa-check text-primary mr-2"></i>Dine-in
                  </p>
                  <p className="mb-1 text-sm">
                    <i className="fa fa-check text-primary mr-2"></i>Takeaway
                  </p>
                  <p className="mb-0 text-sm">
                    <i className="fa fa-times text-gray-400 mr-2"></i>Delivery
                  </p>
                </div>
              </div>
            </div>
            <div className="relative rounded overflow-hidden mb-4" style={{ minHeight: '400px' }}>
              <iframe 
                className="absolute top-0 left-0 w-full h-full border-0" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.2345678901234!2d82.1301234!3d26.7845678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399a1b8c1234567%3A0xabcdef1234567890!2sCivil%20Line%2C%20Faizabad%2C%20Uttar%20Pradesh%20224001!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant Location"
              ></iframe>
            </div>
            <div className="text-center">
              <a 
                href="https://maps.app.goo.gl/bH29boh1KwaSn37N9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary text-white py-2 px-4 font-medium uppercase hover:opacity-90 transition-opacity duration-500 inline-block"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
          <div className="w-full">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border-2 border-gray-200 focus:border-primary focus:outline-none" 
                    id="name" 
                    placeholder="Your Name"
                    required
                  />
                  <label htmlFor="name" className="absolute left-4 top-3 text-gray-600 pointer-events-none transition-all">Your Name</label>
                </div>
                <div className="relative">
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border-2 border-gray-200 focus:border-primary focus:outline-none" 
                    id="email" 
                    placeholder="Your Email"
                    required
                  />
                  <label htmlFor="email" className="absolute left-4 top-3 text-gray-600 pointer-events-none transition-all">Your Email</label>
                </div>
                <div className="relative md:col-span-2">
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border-2 border-gray-200 focus:border-primary focus:outline-none" 
                    id="subject" 
                    placeholder="Subject"
                    required
                  />
                  <label htmlFor="subject" className="absolute left-4 top-3 text-gray-600 pointer-events-none transition-all">Subject</label>
                </div>
                <div className="relative md:col-span-2">
                  <textarea 
                    className="w-full px-4 py-3 border-2 border-gray-200 focus:border-primary focus:outline-none" 
                    placeholder="Leave a message here" 
                    id="message" 
                    rows="6"
                    required
                  ></textarea>
                  <label htmlFor="message" className="absolute left-4 top-3 text-gray-600 pointer-events-none transition-all">Message</label>
                </div>
                <div className="md:col-span-2">
                  <button className="bg-primary text-white w-full py-3 font-medium uppercase hover:opacity-90 transition-opacity duration-500" type="submit">
                    Send Message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
