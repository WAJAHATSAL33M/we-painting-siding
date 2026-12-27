'use client';

import { useState } from 'react';
import './client-testimonials.css';

const testimonials = [
  { id: 'client-testimonial-1', label: 'Client testimonial 1' },
  { id: 'client-testimonial-2', label: 'Client testimonial 2' },
];

function focusPlayer(video) {
  video?.focus({ preventScroll: true });
}

export default function ClientTestimonials() {
  const [playing, setPlaying] = useState(null);

  return <section className="wps-testimonials" id="client-testimonials" aria-labelledby="client-testimonials-title">
    <div className="ah-container">
      <h2 id="client-testimonials-title">Exterior Painting <em>Customer Testimonials</em></h2>
      <div className="wps-testimonial-grid">
        {testimonials.map(({ id, label }) => {
          const path = '/videos/testimonials/' + id;
          return <div className="wps-testimonial-player" key={id}>
            {playing === id ? <video ref={focusPlayer} tabIndex={0} controls playsInline autoPlay preload="none" poster={path + '.webp'} aria-label={label}>
              <source src={path + '.mp4'} type="video/mp4"/>
              <a href={path + '.mp4'}>Open {label.toLowerCase()}</a>
            </video> : <button type="button" className="wps-testimonial-play" onClick={() => setPlaying(id)} aria-label={'Play ' + label.toLowerCase()}>
              <img src={path + '.webp'} width="400" height="712" alt="" loading="lazy" decoding="async"/>
              <span aria-hidden="true" className="wps-testimonial-icon">▶</span>
            </button>}
          </div>;
        })}
      </div>
    </div>
  </section>;
}
