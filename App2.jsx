import React, { useState } from 'react';

// Local images from /public/images
const IMAGES = [
  { id: 1, title: 'Calcutta-raw', src: '/images/abc.jpg' },
  { id: 2, title: 'Where horzons meet', src: '/images/def.jpg' },
  { id: 3, title: 'Curiousity', src: '/images/ghi.jpg' },
  { id: 4, title: 'The Golden Hour', src: '/images/jkl.jpg' },
  { id: 5, title: 'Emotions on Streets', src: '/images/mno.jpg' },
  { id: 6, title: 'Tired...', src: '/images/pqr.jpg' }
];

export default function App() {
  const [query, setQuery] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = IMAGES.filter(img =>
    img.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="site-root">
      <header className="site-header">
        <div className="brand">Swastik's Vision</div>
        <nav className="nav">
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <h1>Storytelling through light & lens</h1>
         
          <a className="btn" href="#gallery">Go Through my Memory Lane</a>
           <p>Capturing life, like a Documentary</p>
        </div>
      </section>

      <main>
        <section id="gallery" className="gallery-section">
          <div className="section-head">
            <h2>Gallery</h2>
            <input
              aria-label="Filter gallery"
              className="search"
              placeholder="Search by title..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>

          <div className="gallery-grid">
            {filtered.map((img, idx) => (
              <figure key={img.id} className="gallery-item" onClick={() => setLightboxIndex(idx)}>
                <img loading="lazy" src={img.src} alt={img.title} />
                <figcaption>{img.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="content">
            <h2>About Me</h2>
            <p>
              I am a street and documentary photographer and videographer who believes every frame should feel like a chapter from a lived story. My work is driven by the art of storytelling — capturing unposed, unfiltered moments that reveal the raw truth of life. From quiet glances on a rainy sidewalk to the chaotic beauty of a bustling street, I seek out the small details that hold the weight of a thousand words. Through light, shadow, and motion, I don’t just document events — I preserve the emotion, atmosphere, and humanity that make them unforgettable.
            </p>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="content">
            <h2>Contact</h2>
            <p>Interested in working together? Send a message or reach out directly:</p>

            <ul className="contact-info">
              <li><strong>Phone:</strong> +91-6289397751</li>
              <li><strong>Email:</strong> <a href="mailto:swastik0410@gmail.com">swastik0410@gmail.com</a></li>
              <li><strong>Instagram:</strong> <a href="https://instagram.com/capture_with_swastik" target="_blank" rel="noreferrer">@capture_with_swastik</a></li>
            </ul>

            {/* Netlify-friendly form */}
            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" className="contact-form">
              <input type="hidden" name="form-name" value="contact" />
              <p style={{display:'none'}}>
                <label>Don’t fill this out if you’re human: <input name="bot-field" /></label>
              </p>

              <label>
                <span>Name</span>
                <input name="name" required />
              </label>

              <label>
                <span>Email</span>
                <input name="email" type="email" required />
              </label>

              <label>
                <span>Message</span>
                <textarea name="message" rows="5" required></textarea>
              </label>

              <button className="btn" type="submit">Send</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>© {new Date().getFullYear()} Swastik's Vision</div>
        <div className="socials">
          <a href="https://instagram.com/capture_with_swastik" target="_blank" rel="noreferrer">Instagram</a>
          <a href="#">Behance</a>
        </div>
      </footer>

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i > 0 ? i - 1 : i))}
          onNext={() => setLightboxIndex((i) => (i < filtered.length - 1 ? i + 1 : i))}
        />
      )}
    </div>
  );
}

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const img = images[index];
  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <div className="lightbox-media">
          <img src={img.src} alt={img.title} />
          <div className="lightbox-caption">
            <h3>{img.title}</h3>
          </div>
        </div>
        <div className="lightbox-controls">
          <button onClick={onPrev} disabled={index === 0} aria-label="Previous">‹ Prev</button>
          <button onClick={onNext} disabled={index === images.length - 1} aria-label="Next">Next ›</button>
        </div>
      </div>
    </div>
  );
}
