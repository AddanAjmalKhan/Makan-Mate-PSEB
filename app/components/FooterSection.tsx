"use client"

export default function FooterSection() {
  const pages = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Menu", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Delivery", href: "#" },
  ]

  const utilityPages = [
    { label: "Start Here", href: "#" },
    { label: "License", href: "#" },
    { label: "Password Protected", href: "#" },
    { label: "404 Not Found", href: "#" },
    { label: "Changelog", href: "#" },
    { label: "View More", href: "#" },
  ]

  const instagramImages = [
    { id: 1, image: "/food-instagram-aesthetic-ramen-noodles.jpg" },
    { id: 2, image: "/food-instagram-aesthetic-french-fries.jpg" },
    { id: 3, image: "/food-instagram-aesthetic-tacos.jpg" },
    { id: 4, image: "/food-instagram-aesthetic-pancakes.jpg" },
  ]

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Left Section - Logo and Info */}
        <div className="footer-left">
          <div className="footer-logo-section">
            <h3 className="footer-logo-text">Makan Mate</h3>
          </div>
          <p className="footer-description">
            In the heat of technology we look at the future with passion and search for our company and...
          </p>
          <div className="footer-social-icons">
            <a href="#" className="footer-social-icon" aria-label="Facebook">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" className="footer-social-icon" aria-label="Twitter">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 002.856-3.51 9.86 9.86 0 01-2.836.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a href="#" className="footer-social-icon" aria-label="Instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </a>
            <a href="#" className="footer-social-icon" aria-label="Pinterest">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M8 12a4 4 0 108 0 4 4 0 00-8 0z" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div className="footer-middle">
          <div className="footer-links-column">
            <h4 className="footer-column-title">Pages</h4>
            <ul className="footer-links-list">
              {pages.map((page) => (
                <li key={page.label}>
                  <a href={page.href} className="footer-link">
                    {page.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-column">
            <h4 className="footer-column-title">Utility Pages</h4>
            <ul className="footer-links-list">
              {utilityPages.map((page) => (
                <li key={page.label}>
                  <a href={page.href} className="footer-link">
                    {page.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Section - Instagram */}
        <div className="footer-right">
          <h4 className="footer-instagram-title">Follow Us On Instagram</h4>
          <div className="footer-instagram-grid">
            {instagramImages.map((item) => (
              <div key={item.id} className="instagram-image-wrapper">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={`Instagram post ${item.id}`}
                  className="instagram-image"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <p>Copyright © 2025 Makan Mate. All Rights Reserved</p>
      </div>
    </footer>
  )
}
