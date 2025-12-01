"use client"

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <div className="logo-container">
            <img src="/makan-mate-logo.png" alt="Makan Mate Logo" className="logo-icon" />
            <span className="logo-text">Makan Mate</span>
          </div>
        </div>

        <div className="navbar-center">
          <a href="#" className="nav-link active">
            Home
          </a>
          <a href="#" className="nav-link">
            About
          </a>
          <a href="#" className="nav-link">
            Menu
          </a>
          <a href="#" className="nav-link">
            Pages
          </a>
          <a href="#" className="nav-link">
            Contact
          </a>
        </div>

        <div className="navbar-right">
          <button className="order-now-btn">Order Now</button>
        </div>
      </div>
    </nav>
  )
}
