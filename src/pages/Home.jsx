function Home() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: '0.7rem', color: '#93c5fd' }}>
        React Router Practice
      </h1>

      <p style={{ maxWidth: '600px', marginBottom: '1.8rem', lineHeight: '1.6' }}>
        This project is a simple product catalog built to practice routing concepts
        in React, including navigation, nested routes, and dynamic routes.
      </p>

      <div className="grid">
        <div className="card">
          <h3>Routing</h3>
          <p>Navigate between pages without page reload.</p>
        </div>

        <div className="card">
          <h3>Nested Routes</h3>
          <p>Products page uses nested routing.</p>
        </div>

        <div className="card">
          <h3>Dynamic Pages</h3>
          <p>Each product has its own detail page.</p>
        </div>
      </div>
    </div>
  )
}

export default Home