import React, { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { config, emailJsConfig } from '../config/config';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (formData.name && formData.email && formData.message) {
      setSending(true);
      
      try {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: emailJsConfig.serviceId,
            template_id: emailJsConfig.templateId,
            user_id: emailJsConfig.publicKey,
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              message: formData.message,
              to_email: config.email
            }
          })
        });

        if (response.ok) {
          alert('Thank you for your message! I will get back to you soon.');
          setFormData({ name: '', email: '', message: '' });
        } else {
          alert(`Failed to send message. Please try again or email me directly at ${config.email}`);
        }
      } catch (error) {
        alert(`Failed to send message. Please try again or email me directly at ${config.email}`);
      } finally {
        setSending(false);
      }
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Let's Connect</h2>
          <div className="contact-divider"></div>
          <p className="contact-subtitle">
            Have a project in mind? Let's work together to bring your ideas to life.
          </p>
        </div>

        <div className="contact-cards">
          <a href={`mailto:${config.email}`} className="contact-card">
            <div className="contact-card-icon">
              <Mail size={28} />
            </div>
            <h3 className="contact-card-title">Email</h3>
            <p className="contact-card-text">{config.email}</p>
          </a>

          <a href={config.github} target="_blank" rel="noopener noreferrer" className="contact-card">
            <div className="contact-card-icon">
              <Github size={28} />
            </div>
            <h3 className="contact-card-title">GitHub</h3>
            <p className="contact-card-text">{config.github.replace('https://', '')}</p>
          </a>

          <a href={config.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card">
            <div className="contact-card-icon">
              <Linkedin size={28} />
            </div>
            <h3 className="contact-card-title">LinkedIn</h3>
            <p className="contact-card-text">{config.linkedin.replace('https://', '')}</p>
          </a>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="form-input"
                placeholder="Your Name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="form-input"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="form-textarea"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={sending}
              className="form-submit"
            >
              {sending && <div className="form-spinner"></div>}
              {sending ? 'Sending Message...' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;