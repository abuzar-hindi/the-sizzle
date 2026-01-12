import { useState } from 'react'

const Menu = () => {
  const [activeTab, setActiveTab] = useState('breakfast')

  const menuItems = {
    breakfast: [
      { name: 'Continental Breakfast', price: '₹250', description: 'Fresh bread, eggs, juice, and coffee', image: '/images/menu-1.jpg' },
      { name: 'Pancakes with Syrup', price: '₹180', description: 'Fluffy pancakes served with maple syrup', image: '/images/menu-2.jpg' },
      { name: 'Masala Dosa', price: '₹120', description: 'Crispy dosa with potato masala and sambar', image: '/images/menu-3.jpg' },
      { name: 'Poha & Jalebi', price: '₹90', description: 'Traditional breakfast with sweet jalebi', image: '/images/menu-4.jpg' },
      { name: 'Egg Bhurji', price: '₹150', description: 'Spiced scrambled eggs with toast', image: '/images/menu-5.jpg' },
      { name: 'Aloo Paratha', price: '₹100', description: 'Stuffed paratha with butter and curd', image: '/images/menu-6.jpg' },
      { name: 'Sandwich Platter', price: '₹200', description: 'Grilled sandwich with french fries', image: '/images/menu-7.jpg' },
      { name: 'Fresh Fruit Bowl', price: '₹160', description: 'Assorted seasonal fruits', image: '/images/menu-8.jpg' }
    ],
    lunch: [
      { name: 'Thali Special', price: '₹350', description: 'Complete thali with dal, sabzi, rice, and roti', image: '/images/menu-1.jpg' },
      { name: 'Biryani Combo', price: '₹400', description: 'Fragrant biryani with raita and salad', image: '/images/menu-2.jpg' },
      { name: 'North Indian Thali', price: '₹380', description: 'Delicious north Indian specialties', image: '/images/menu-3.jpg' },
      { name: 'South Indian Meals', price: '₹320', description: 'Traditional south Indian meal', image: '/images/menu-4.jpg' },
      { name: 'Veg Curry & Rice', price: '₹280', description: 'Mixed vegetable curry with steamed rice', image: '/images/menu-5.jpg' },
      { name: 'Paneer Tikka', price: '₹320', description: 'Grilled paneer with mint chutney', image: '/images/menu-6.jpg' },
      { name: 'Rajma Chawal', price: '₹240', description: 'Kidney beans curry with rice', image: '/images/menu-7.jpg' },
      { name: 'Chole Bhature', price: '₹260', description: 'Spicy chickpeas with fluffy bhature', image: '/images/menu-8.jpg' }
    ],
    dinner: [
      { name: 'Butter Chicken', price: '₹450', description: 'Creamy butter chicken with naan', image: '/images/menu-1.jpg' },
      { name: 'Dal Makhani', price: '₹280', description: 'Rich and creamy black lentils', image: '/images/menu-2.jpg' },
      { name: 'Paneer Butter Masala', price: '₹380', description: 'Creamy paneer in tomato gravy', image: '/images/menu-3.jpg' },
      { name: 'Mix Veg Curry', price: '₹300', description: 'Assorted vegetables in flavorful gravy', image: '/images/menu-4.jpg' },
      { name: 'Garlic Naan', price: '₹80', description: 'Fresh garlic naan from tandoor', image: '/images/menu-5.jpg' },
      { name: 'Malai Kofta', price: '₹360', description: 'Creamy koftas in rich gravy', image: '/images/menu-6.jpg' },
      { name: 'Kadhai Paneer', price: '₹340', description: 'Paneer cooked in kadhai style', image: '/images/menu-7.jpg' },
      { name: 'Veg Biryani', price: '₹320', description: 'Fragrant vegetable biryani', image: '/images/menu-8.jpg' }
    ]
  }

  const tabs = [
    { id: 'breakfast', label: 'Breakfast', icon: 'fa-coffee', subtitle: 'Popular' },
    { id: 'lunch', label: 'Lunch', icon: 'fa-hamburger', subtitle: 'Special' },
    { id: 'dinner', label: 'Dinner', icon: 'fa-utensils', subtitle: 'Lovely' }
  ]

  return (
    <div className="py-12 lg:py-20" id="menu">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h5 className="section-title font-secondary text-center text-primary font-normal mb-2">Food Menu</h5>
          <h1 className="mb-5 text-4xl font-bold">Most Popular Items</h1>
        </div>
        <div className="text-center">
          <div className="flex flex-wrap justify-center gap-6 mb-8 border-b-2 border-gray-200 pb-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`flex items-center text-left mx-0 sm:mx-3 pb-3 px-0 bg-transparent border-0 ${
                  activeTab === tab.id ? 'border-b-2 border-primary' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <i className={`fa ${tab.icon} text-2xl text-primary`}></i>
                <div className="pl-3">
                  <small className="text-gray-600 block">{tab.subtitle}</small>
                  <h6 className="-mt-1 mb-0 font-semibold">{tab.label}</h6>
                </div>
              </button>
            ))}
          </div>
          <div>
            <div className={`${activeTab === 'breakfast' ? 'block' : 'hidden'}`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {menuItems[activeTab].map((item, index) => (
                  <div key={index} className="w-full">
                    <div className="flex items-center">
                      <img className="flex-shrink-0 w-20 h-20 object-cover rounded" src={item.image} alt={item.name} />
                      <div className="w-full flex flex-col text-left pl-4">
                        <h5 className="flex justify-between border-b-2 border-gray-200 pb-2 mb-2">
                          <span className="font-semibold">{item.name}</span>
                          <span className="text-primary font-bold">{item.price}</span>
                        </h5>
                        <small className="text-gray-600 italic">{item.description}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Menu
