import "./HealthyFamilySection.css"

export default function HealthyFamilySection() {
  return (
    <section className="healthy-family-section">
      <div className="healthy-family-container">
        <div className="healthy-family-left">
          <div className="healthy-family-image-wrapper">
            <img
              src="/images/healthy-food.jpg"
              alt="Healthy food cooking preparation"
              className="healthy-family-image"
            />
            <div className="contact-card">
              <h3 className="contact-card-title">Come and visit us</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <svg
                    className="contact-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span className="contact-text">6264-2233 Ext 10-18</span>
                </div>
                <div className="contact-item">
                  <svg
                    className="contact-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                  <span className="contact-text">order@makanmate.com</span>
                </div>
                <div className="contact-item">
                  <svg
                    className="contact-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span className="contact-text">
                    35-B Fishery Port Road, Jurong Central Fish Market, Singapore, 619744
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="healthy-family-right">
          <h2 className="healthy-family-headline">We provide healthy food for your family.</h2>
          <p className="healthy-family-text">
            Our story began with a vision to create a unique dining experience that merges fine dining, exceptional
            service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots
            while infusing a global palate.
          </p>
          <p className="healthy-family-text">
            At place, we believe that dining is not just about food but also about the overall experience. Our staff,
            renowned for their warmth and dedication, strives to make every visit an unforgettable event.
          </p>
          <button className="healthy-family-button">More About Us</button>
        </div>
      </div>
    </section>
  )
}
