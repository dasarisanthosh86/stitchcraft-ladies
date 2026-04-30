import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">Perfect Fit. Elegant Style.</h1>
                <p className="hero-subtitle">Custom Tailoring & Designer Wear for the Modern Woman</p>
                <div className="hero-buttons">
                    <a href="#contact" className="btn-primary">Book Your Stitching Today</a>
                    <a href="#gallery" className="btn-accent">View Our Designs</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
