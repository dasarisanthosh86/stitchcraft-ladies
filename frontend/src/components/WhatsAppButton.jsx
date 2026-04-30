import React from 'react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
    const phoneNumber = "919014794947";
    const defaultMessage = "Hi DLP Ladies Tailor! I would like to know more about your custom stitching services.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="whatsapp-float">
            <svg viewBox="0 0 32 32" className="whatsapp-icon">
                <path d="M16 2.5a13.5 13.5 0 0 0-11.4 20.6L2.5 30l7.1-2.1A13.5 13.5 0 1 0 16 2.5zm0 2.2a11.3 11.3 0 0 1 9.6 17.3l-1.3 2.1-4.6 1.3 1.3-4.5 2-1.2A11.3 11.3 0 1 1 16 4.7zm-4.3 6c-.3 0-.8.1-1.2.5-.4.5-1.5 1.5-1.5 3.6 0 2.1 1.6 4.2 1.8 4.4.2.3 3 4.6 7.3 6.4 1 .4 1.8.6 2.4.8.9.3 1.8.2 2.5.1.8-.1 2.3-.9 2.7-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5-.5-.2-2.7-1.3-3.1-1.5-.4-.2-.7-.3-.9.1-.3.5-1.2 1.5-1.5 1.8-.3.3-.6.3-1 .1L13 14c-1.2-1.3-1.6-1.5-1.6-1.5-.3-.5 0-.8.2-1 .2-.2.5-.5.7-.8.2-.2.3-.4.4-.7s0-.6-.1-.8c-.1-.3-.9-2.2-1.2-3-.3-.8-.6-.7-.9-.7h-.7z" />
            </svg>
        </a>
    );
};

export default WhatsAppButton;
