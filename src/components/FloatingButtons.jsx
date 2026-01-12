const FloatingButtons = () => {
  const phoneNumber = '+919236359327'
  const whatsappNumber = '919236359327'
  const message = 'Hello! I would like to know more about The Sizzle Restaurant.'

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        title="WhatsApp us"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </a>

      {/* Call Now Button */}
      <a
        href={`tel:${phoneNumber}`}
        className="fixed bottom-6 z-50 bg-primary hover:bg-primary/90 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        style={{ right: '5.5rem' }}
        title="Call Now"
      >
        <i className="fa fa-phone text-xl"></i>
      </a>
    </>
  )
}

export default FloatingButtons

