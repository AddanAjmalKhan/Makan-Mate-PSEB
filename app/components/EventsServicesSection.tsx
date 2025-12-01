export default function EventsServicesSection() {
  const services = [
    {
      id: 1,
      title: "Caterings",
      image: "/catering-food-sharing.jpg",
      description: "In the new era of technology we look in the future with certainty for life.",
    },
    {
      id: 2,
      title: "Birthdays",
      image: "/birthday-party.png",
      description: "In the new era of technology we look in the future with certainty for life.",
    },
    {
      id: 3,
      title: "Weddings",
      image: "/wedding-couple-romantic.jpg",
      description: "In the new era of technology we look in the future with certainty for life.",
    },
    {
      id: 4,
      title: "Events",
      image: "/event-gathering-people.jpg",
      description: "In the new era of technology we look in the future with certainty for life.",
    },
  ]

  return (
    <section className="events-services-section">
      <div className="events-services-container">
        <h2 className="events-services-title">
          We also offer unique
          <br />
          services for your events
        </h2>
        <div className="events-services-grid">
          {services.map((service) => (
            <div key={service.id} className="events-service-card">
              <img src={service.image || "/placeholder.svg"} alt={service.title} className="events-service-image" />
              <h3 className="events-service-title">{service.title}</h3>
              <p className="events-service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
