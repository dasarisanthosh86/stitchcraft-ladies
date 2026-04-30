import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            const response = await fetch('http://localhost:8000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (data.status === 'success') {
                setStatus('Thank you! Your message has been sent successfully.');
                setFormData({ name: '', phone: '', message: '' });
            }
        } catch (error) {
            console.error('Error submitting form', error);
            setStatus('Oops! Something went wrong. Please try again or contact us via WhatsApp.');
        }
    };

    return (
        <footer id="contact" className="contact-section">
            <div className="section-container contact-container">
                <div className="contact-info">
                    <h2 className="section-title" style={{ textAlign: 'left', transform: 'none', left: '0' }}>Get In Touch</h2>
                    <p className="contact-desc">
                        Ready to experience the perfect fit? Book your appointment or reach out for inquiries. Our master tailors are ready to assist you.
                    </p>
                    <div className="info-block">
                        <h4>Visit Us</h4>
                        <p>NTR COLONY BESIDE RAJEEV GHANDI NAGER GUNTUR<br />City, State 12345</p>
                    </div>
                    <div className="info-block">
                        <h4>Call Us</h4>
                        <p>+91 9014794947</p>
                    </div>
                    <div className="info-block">
                        <h4>Hours</h4>
                        <p>Mon-Sat: 10:00 AM - 8:00 PM</p>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h3>Send us a Message</h3>
                        <div className="form-group">
                            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <input type="tel" name="phone" placeholder="Your Phone Number" value={formData.phone} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <textarea name="message" rows="4" placeholder="How can we help you?" value={formData.message} onChange={handleChange} required></textarea>
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
                        {status && <p className={`form-status ${status.includes('Oops') ? 'error' : 'success'}`}>{status}</p>}
                    </form>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} DLP Ladies Tailor. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Contact;
