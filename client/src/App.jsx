import "./App.css"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import WorkshopDetails from "./components/WorkshopDetails"
import LearningOutcomes from "./components/LearningOutcomes"
import FAQ from "./components/FAQ"
import RegistrationForm from "./components/RegistrationForm"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="app">

      {/* Top Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About / Workshop Intro */}
      <WorkshopDetails />

      {/* What user will learn */}
      <LearningOutcomes />

      {/* FAQ */}
      <FAQ />

      {/* Registration CTA */}
      <RegistrationForm />

      {/* Footer */}
      <Footer />

    </div>
  )
}

export default App