import { useState } from "react";
import axios from "axios";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Invalid email");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Phone must be exactly 10 digits");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/enquiry",
        formData
      );

      alert("Registration successful!");

      setFormData({
        name: "",
        email: "",
        phone: ""
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Something went wrong");
    }
  };

  return (
    <section className="form-section">
      <div className="form-card">
        <h2>Start Your AI Journey Today</h2>
        <p>Secure your seat for the AI Workshop</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <button type="submit">Enroll Now</button>
        </form>
      </div>
    </section>
  );
}

export default RegistrationForm;