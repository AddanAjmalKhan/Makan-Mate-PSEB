"use client"

import "../components/MenuSection.css"

const MenuSection = () => {
  const menuItems = [
    {
      id: 1,
      title: "Breakfast",
      description: "In the new era of technology we look in the future with certainty and pride for our life.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 8C13.37 8 8 13.37 8 20C8 26.63 13.37 32 20 32C26.63 32 32 26.63 32 20C32 13.37 26.63 8 20 8ZM20 28C15.59 28 12 24.41 12 20C12 15.59 15.59 12 20 12C24.41 12 28 15.59 28 20C28 24.41 24.41 28 20 28Z"
            fill="#666"
          />
        </svg>
      ),
    },
    {
      id: 2,
      title: "Main Dishes",
      description: "In the new era of technology we look in the future with certainty and pride for our life.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M20 8C13.37 8 8 13.37 8 20C8 26.63 13.37 32 20 32C26.63 32 32 26.63 32 20C32 13.37 26.63 8 20 8ZM20 28C15.59 28 12 24.41 12 20C12 15.59 15.59 12 20 12C24.41 12 28 15.59 28 20C28 24.41 24.41 28 20 28Z"
            fill="#666"
          />
          <circle cx="20" cy="20" r="4" fill="#666" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "Drinks",
      description: "In the new era of technology we look in the future with certainty and pride for our life.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 10H28L26 28C25.88 29.1 24.94 30 24 30H16C14.96 30 14.04 29.1 14 28L12 10Z"
            fill="none"
            stroke="#666"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12V8H24V12"
            fill="none"
            stroke="#666"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 4,
      title: "Desserts",
      description: "In the new era of technology we look in the future with certainty and pride for our life.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 14C12 12.9 12.9 12 14 12H26C27.1 12 28 12.9 28 14V24C28 26.21 26.21 28 24 28H16C13.79 28 12 26.21 12 24V14Z"
            fill="none"
            stroke="#666"
            strokeWidth="1.5"
          />
          <path d="M16 8V12M20 8V12M24 8V12" stroke="#666" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
  ]

  return (
    <section className="menu-section">
      <div className="menu-container">
        <h2 className="menu-title">Browse Our Menu</h2>
        <div className="menu-cards-wrapper">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-icon-holder">{item.icon}</div>
              <h3 className="menu-card-title">{item.title}</h3>
              <p className="menu-card-description">{item.description}</p>
              <a href="#" className="menu-explore-link">
                Explore Menu
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MenuSection
