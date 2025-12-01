export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote: "The best restaurant",
      review:
        "Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles.",
      name: "Sophie Robson",
      location: "Los Angeles, CA",
      avatar: "/avatar-sophie.jpg",
    },
    {
      id: 2,
      quote: "Simply delicious",
      review:
        "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.",
      name: "Matt Cannon",
      location: "San Diego, CA",
      avatar: "/avatar-matt.jpg",
    },
    {
      id: 3,
      quote: "One of a kind restaurant",
      review:
        "The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. The food was the highlight of our evening. Highly recommended.",
      name: "Andy Smith",
      location: "San Francisco, CA",
      avatar: "/avatar-andy.jpg",
    },
  ]

  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">What Our Customers Say</h2>
      <div className="testimonials-container">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-quote">{testimonial.quote}</div>
            <div className="testimonial-review">{testimonial.review}</div>
            <div className="testimonial-author">
              <img src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} className="author-avatar" />
              <div className="author-info">
                <div className="author-name">{testimonial.name}</div>
                <div className="author-location">{testimonial.location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
