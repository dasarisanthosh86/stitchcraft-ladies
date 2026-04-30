import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section-container about-section">
            <div className="about-content">
                <h2 className="section-title">The Art of Tailoring</h2>
                <p className="about-text">
                    At DLP Ladies Tailor, we believe that every woman deserves clothing that fits immaculately and reflects her unique style. With years of expertise in high-end stitching and custom design, our artisans bring your fashion dreams to life.
                </p>
                <p className="about-text">
                    From intricate bridal lehengas to perfectly fitted blouses and everyday elegance, we blend traditional craftsmanship with modern aesthetics to deliver unparalleled quality.
                </p>
                <div className="about-features">
                    <div className="feature">
                        <span className="feature-number">10+</span>
                        <span className="feature-text">Years of Expertise</span>
                    </div>
                    <div className="feature">
                        <span className="feature-number">5k+</span>
                        <span className="feature-text">Happy Clients</span>
                    </div>
                    <div className="feature">
                        <span className="feature-number">100%</span>
                        <span className="feature-text">Custom Fit</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
