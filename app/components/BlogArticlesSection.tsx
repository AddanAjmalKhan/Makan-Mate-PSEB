"use client"

export default function BlogArticlesSection() {
  const articles = [
    {
      id: 1,
      image: "/burger-article.jpg",
      title: "Top Burger Tips and Tricks",
    },
    {
      id: 2,
      image: "/pasta-article.jpg",
      title: "Homemade Pasta Perfection",
    },
    {
      id: 3,
      image: "/chicken-article.jpg",
      title: "Crispy Chicken Recipe",
    },
    {
      id: 4,
      image: "/pizza-article.jpg",
      title: "Authentic Italian Pizza",
    },
  ]

  const featuredArticle = {
    image: "/featured-burger.jpg",
    description:
      "The great Italian dish is something a perfect blend of fresh ingredients with traditional flavors that will take your taste buds on a journey. Discover the secrets behind creating the perfect dish.",
  }

  return (
    <section className="blog-articles-section">
      <div className="blog-articles-container">
        <h2 className="blog-articles-title">Our Blog & Articles</h2>

        <div className="blog-articles-content">
          {/* Featured Article */}
          <div className="featured-article">
            <img src={featuredArticle.image || "/placeholder.svg"} alt="Featured article" className="featured-image" />
            <p className="featured-description">{featuredArticle.description}</p>
          </div>

          {/* Articles Grid */}
          <div className="articles-section">
            <div className="articles-header">
              <button className="read-more-btn">Read More</button>
            </div>
            <div className="articles-grid">
              {articles.map((article) => (
                <article key={article.id} className="article-card">
                  <img src={article.image || "/placeholder.svg"} alt={article.title} className="article-image" />
                  <h3 className="article-title">{article.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
