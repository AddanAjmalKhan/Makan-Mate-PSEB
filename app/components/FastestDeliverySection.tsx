"use client"

export default function FastestDeliverySection() {
  return (
    <section className="fastest-delivery-section">
      <div className="fastest-delivery-container">
        <div className="fastest-delivery-images">
          <div className="image-layout">
            <img src="/chef-preparing-food.jpg" alt="Chef preparing food" className="large-image" />
            <div className="small-images">
              <div className="small-image-wrapper">
                <img src="/salad-food.jpg" alt="Fresh salad" className="small-image" />
                <div className="badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="11" fill="#ff6b35" stroke="white" strokeWidth="2" />
                    <text x="50%" y="55%" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
                      ⏱
                    </text>
                  </svg>
                </div>
              </div>
              <div className="small-image-wrapper">
                <img src="/grilled-food.jpg" alt="Grilled dishes" className="small-image" />
                <div className="badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="11" fill="#ff6b35" stroke="white" strokeWidth="2" />
                    <text x="50%" y="55%" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
                      ♥
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="fastest-delivery-content">
          <h2 className="fastest-delivery-title">Fastest Food Delivery in City</h2>
          <p className="fastest-delivery-description">
            Our visual designer lets you quickly end of a down your way to custompage for both keep desktop.
          </p>

          <div className="delivery-features">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#ff6b35" />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="feature-text">Delivery within 30 minutes</span>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#ff6b35" />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="feature-text">Best Offer & Prices</span>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#ff6b35" />
                  <path
                    d="M8 12L11 15L16 9"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="feature-text">Online Services Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
