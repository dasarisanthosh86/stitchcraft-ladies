import React, { useState } from 'react';
import './Gallery.css';

const galleryImages = [
    { src: 'hero_bg_elegant_fashion.png', category: 'Dresses' },
    { src: 'services_lehenga.png', category: 'Dresses' },
    { src: 'services_designer.png', category: 'Dresses' },
    { src: 'gallery_1.png', category: 'Dresses' },
    { src: 'blouse_model_1_1777537523489.png', category: 'Blouses' },
    { src: 'blouse_model_2_1777537548755.png', category: 'Blouses' },
    { src: 'blouse_model_3_1777537614254.png', category: 'Blouses' },
    { src: 'blouse_model_4_1777537705448.png', category: 'Blouses' },
    { src: 'blouse_model_5_1777537787816.png', category: 'Blouses' },
    { src: 'services_blouse.png', category: 'Blouses' },
    { src: 'blouse_model_1_1777537523489.png', category: 'Blouses' },
    { src: 'blouse_model_2_1777537548755.png', category: 'Blouses' },
    { src: 'blouse_model_3_1777537614254.png', category: 'Blouses' },
    { src: 'blouse_model_4_1777537705448.png', category: 'Blouses' }
];

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);

    const filteredImages = activeCategory === 'All' 
        ? galleryImages 
        : galleryImages.filter(img => img.category === activeCategory);

    return (
        <section id="gallery" className="section-container gallery-section">
            <h2 className="section-title">Our Craftsmanship</h2>
            
            <div className="gallery-filters">
                {['All', 'Dresses', 'Blouses'].map(category => (
                    <button 
                        key={category}
                        className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="gallery-masonry">
                {filteredImages.map((img, index) => (
                    <div className="gallery-item" key={index} onClick={() => setSelectedImage(img.src)}>
                        <div className="gallery-img-wrapper">
                            <img src={`/src/assets/${img.src}`} alt={`Fashion design ${index + 1}`} />
                        </div>
                    </div>
                ))}
            </div>

            {selectedImage && (
                <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedImage(null)}>&times;</button>
                        <img src={`/src/assets/${selectedImage}`} alt="Selected design" className="modal-img" />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;

