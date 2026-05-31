import React from 'react'
import { Helmet } from 'react-helmet'

import './page.css'

const Contact = () => {
  const whatsappLink =
    'https://wa.me/+260970801919?text=hello i would like to know more about future brands, i found it on wbsite'

  return (
    <main className="route-page">
      <Helmet>
        <title>Contact - FutureBrands</title>
      </Helmet>
      <section className="route-hero route-hero--compact">
        <p className="route-kicker">Start a project</p>
        <h1>Tell FutureBrands what you want to build next.</h1>
        <p>
          Send the idea, deadline, budget range, or the rough version. We can
          shape the direction from there.
        </p>
        <a className="route-button" href={whatsappLink} target="_blank" rel="noopener noreferrer">
          WhatsApp us
        </a>
      </section>

      <section className="contact-panel">
        <div className="contact-copy">
          <span>Email contact</span>
          <h2>Send a quick brief</h2>
          <p>
            Use the form for logo design, brand work, websites, mobile app ideas,
            or digital campaigns.
          </p>
        </div>
        <form className="contact-form" action="https://submit-form.com/BexxvTDbj">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" placeholder="Message" required />

          <button type="submit">Send</button>
        </form>
      </section>
    </main>
  )
}

export default Contact
