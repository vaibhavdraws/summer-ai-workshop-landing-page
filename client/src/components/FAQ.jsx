import { useState } from "react"

function FAQ() {
  const faqs = [
    {
      question: "Do I need prior coding experience?",
      answer: "No, this workshop is beginner-friendly."
    },
    {
      question: "Will sessions be live?",
      answer: "Yes, all sessions will be live and interactive."
    },
    {
      question: "Will I get a certificate?",
      answer: "Yes, students will receive a completion certificate."
    }
  ]

  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>

      <div className="faq-layout">
        <div className="faq-image">
          <img src="/FAQs.jpg" alt="FAQ Help" />
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-card">
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <h3>{faq.question}</h3>
                <span>{openIndex === index ? "-" : "+"}</span>
              </div>

              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ