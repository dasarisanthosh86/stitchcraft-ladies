import React from 'react';
import './Testimonials.css';

const testimonials = [
    {
        name: 'Priya Sharma',
        text: 'DLP Ladies Tailor made my dream wedding lehenga a reality. The fit was absolutely perfect, and the craftsmanship was beyond my expectations.',
        role: 'Bride'
    },
    {
        name: 'Aarti Desai',
        text: 'I have been getting all my designer wear stitched here for over 3 years. The attention to detail is unmatched in the city.',
        role: 'Regular Client'
    },
    {
        name: 'Sneha Patel',
        text: 'The alterations they did on my gown were seamless. It feels like a brand new dress made just for me!',
        role: 'Fashion Enthusiast'
    }
];

const Testimonials = () => {
    return (
        <section className="section-container testimonials-section">
            <h2 className="section-title">What Our Clients Say</h2>
            <div className="testimonials-grid">
                {testimonials.map((t, index) => (
                    <div className="testimonial-card" key={index}>
                        <div className="quote-icon">"</div>
                        <p className="testimonial-text">{t.text}</p>
                        <h4 className="testimonial-name">{t.name}</h4>
                        <span className="testimonial-role">{t.role}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
