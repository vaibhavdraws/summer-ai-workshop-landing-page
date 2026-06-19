function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/ai1.jpg" alt="AI Learn Logo" />
        <span>AI Learn</span>
      </div>

      <ul className="nav-links">
        <li>Courses</li>
        <li>Projects</li>
        <li>About</li>
        <li>Blog</li>
      </ul>

      <button className="nav-btn">Register</button>
    </nav>
  )
}

export default Navbar