import React from 'react';
import WhatsAppButton from './WhatsAppButton';

const FloatingWhatsAppButton = ({ 
  phoneNumber = "923075038592", 
  message = "Hello, I want to ask about your website" 
}) => {
  return (
    <WhatsAppButton
      phoneNumber={phoneNumber}
      message={message}
      className="floating"
      aria-label="Contact us on WhatsApp"
    />
  );
};

export default FloatingWhatsAppButton;
