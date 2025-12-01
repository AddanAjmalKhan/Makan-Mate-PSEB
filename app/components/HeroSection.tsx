"use client"

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Best food for
          <br />
          your taste
        </h1>
        <p className="hero-subtitle">
          Discover delectable cuisine and unforgettable moments
          <br />
          in our welcoming culinary haven.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-primary">Book A Table</button>
          <button className="btn btn-secondary">Explore Menu</button>
        </div>
      </div>
    </section>
  )
}
