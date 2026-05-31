import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'

import './page.css'
import work1 from '../assets/work1.jpg'
import logoDesign from '../assets/logo_design.jpg'
import webDev from '../assets/web_dev.jpg'
import addDesign from '../assets/ADDV1.jpg'
import mobileMate from '../assets/mobilemate 1.jpg'
import primeTech from '../assets/primetech.jpg'
import businessCards from '../assets/Business_Cards_Box_Mockup_1 copy.png'
import chapsInnovation from '../assets/chaps innovation edited.png'
import futureBrandsAd from '../assets/future brands ad3.png'
import futureBrandsAdvert from '../assets/future brands ardvert.jpg'
import homeDesign from '../assets/home.png'
import mwenyaBusinessCard from '../assets/mwenya BS front.png'
import tgInnovations from '../assets/TG INNOVATIONS 2.png'
import lastTrumpetSingers from '../assets/The last trumpet singers EDITED.jpg'

const designItems = [
  {
    title: 'Social Media Branding',
    image: work1,
    description: 'Campaign visuals, content systems, and platform-ready creative direction.',
  },
  {
    title: 'Logo Design',
    image: logoDesign,
    description: 'Sharp visual identities built around memorable marks and practical brand usage.',
  },
  {
    title: 'Web Development',
    image: webDev,
    description: 'Modern website interfaces that pair polished visuals with reliable user flows.',
  },
  {
    title: 'Advertising Design',
    image: addDesign,
    description: 'High-impact promotional graphics for launches, offers, and brand awareness.',
  },
  {
    title: 'Mobile Concepts',
    image: mobileMate,
    description: 'Product and app visuals shaped for clarity, usability, and quick understanding.',
  },
  {
    title: 'Tech Branding',
    image: primeTech,
    description: 'Digital-first design systems for bold technical products and services.',
  },
  {
    title: 'Business Card Mockup',
    image: businessCards,
    description: 'Professional print-ready presentation for brand cards and identity previews.',
  },
  {
    title: 'Chaps Innovation',
    image: chapsInnovation,
    description: 'A clean innovation-focused visual identity with strong promotional impact.',
  },
  {
    title: 'Future Brands Campaign',
    image: futureBrandsAd,
    description: 'Bold advertising artwork built around FutureBrands messaging and visibility.',
  },
  {
    title: 'Future Brands Advert',
    image: futureBrandsAdvert,
    description: 'Brand promotion creative designed for digital reach and recognition.',
  },
  {
    title: 'Home Interface Concept',
    image: homeDesign,
    description: 'A polished digital interface concept with clear hierarchy and modern styling.',
  },
  {
    title: 'Mwenya Business Card',
    image: mwenyaBusinessCard,
    description: 'Business card artwork designed for a strong, direct first impression.',
  },
  {
    title: 'TG Innovations',
    image: tgInnovations,
    description: 'Technology brand artwork with a sharp, futuristic visual direction.',
  },
  {
    title: 'The Last Trumpet Singers',
    image: lastTrumpetSingers,
    description: 'Event and music-focused design with expressive composition and atmosphere.',
  },
]

const Designs = () => {
  return (
    <main className="route-page">
      <Helmet>
        <title>Designs - FutureBrands</title>
      </Helmet>
      <section className="route-hero route-hero--compact">
        <p className="route-kicker">Creative portfolio</p>
        <h1>Designs that make brands feel built for the future.</h1>
        <p>
          Explore visual identities, social campaigns, web interfaces, and digital
          creative work made to be clean, bold, and useful.
        </p>
      </section>

      <section className="design-grid" aria-label="Design portfolio">
        {designItems.map((item) => (
          <article className="design-card" key={item.title}>
            <img src={item.image} alt={item.title} />
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="design-booking">
        <Link to="/contact" className="book-now-button">
          <span>Book us now</span>
        </Link>
      </section>
    </main>
  )
}

export default Designs
