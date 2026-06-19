import workshop1 from "../assets/workshop1.jpg"

function WorkshopDetails() {
  const details = [
    { title: "Age Group", info: "8–14 Years" },
    { title: "Duration", info: "4 Weeks" },
    { title: "Mode", info: "Online Live Sessions" },
    { title: "Fees", info: "₹2,999" },
    { title: "Batch Size", info: "20 Students Max" },
    { title: "Projects", info: "3 Hands-on Projects" },
    { title: "Certificate", info: "Included" },
    { title: "Schedule", info: "Weekend Classes" }
  ]

  return (
    <section className="details">
      <img src="workshop1.jpg" alt="Workshop" className="workshop-image" />

      <h2>What Happens in the Workshop?</h2>

      <p className="workshop-description">
        Students will explore the basics of Artificial Intelligence,
        Robotics, and future technologies through live sessions, fun
        activities, and hands-on projects. They will learn how machines
        think, build simple robots, and understand how AI works in real life.
      </p>

      <h2>Workshop Details</h2>

      <div className="details-grid">
        {details.map((detail, index) => (
          <div className="detail-card" key={index}>
            <h3>{detail.title}</h3>
            <p>{detail.info}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WorkshopDetails