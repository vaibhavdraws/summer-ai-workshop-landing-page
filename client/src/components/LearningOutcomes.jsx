function LearningOutcomes() {
  return (
    <section className="outcomes">
      <div className="outcomes-image">
        <img src="/learning1.jpg" alt="Learning AI and robotics" />
      </div>

      <h2>What Students Will Learn</h2>

      <div className="outcomes-grid">
        <div className="outcome-card">
          <span>🤖</span>
          <p>Build and program simple robots</p>
        </div>

        <div className="outcome-card">
          <span>🧠</span>
          <p>Understand AI and machine learning basics</p>
        </div>

        <div className="outcome-card">
          <span>💻</span>
          <p>Create beginner coding projects</p>
        </div>
      </div>
    </section>
  )
}

export default LearningOutcomes