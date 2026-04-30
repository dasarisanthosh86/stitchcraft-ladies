import React from 'react';
import './Services.css';

const servicesData = [
    {
        title: 'Designer Blouse Stitching',
        description: 'Perfectly fitted, custom-designed blouses with intricate embroidery and modern cuts.',
        img: 'services_blouse.png'
    },
    {
        title: 'Bridal Lehenga Stitching',
        description: 'Breathtaking lehengas tailored with precision for your most special day.',
        img: 'services_lehenga.png' // Placeholder for now
    },
    {
        title: 'Custom Designer Wear',
        description: 'From elegant gowns to sophisticated suits, we craft garments that are uniquely yours.',
        img: 'services_designer.png' // Placeholder for now
    },
    {
        title: 'Premium Alterations',
        description: 'Expert alterations to ensure your existing wardrobe fits flawlessly.',
        img: 'services_alteration.png' // Placeholder for now
    }
];

const Services = () => {
    return (
        <section id="services" className="section-container">
            <h2 className="section-title">Our Services</h2>
            <div className="services-grid">
                {servicesData.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="service-img-wrapper">
                            <img src={`/src/assets/${service.img}`} alt={service.title} className="service-img" />
                        </div>
                        <div className="service-content">
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
