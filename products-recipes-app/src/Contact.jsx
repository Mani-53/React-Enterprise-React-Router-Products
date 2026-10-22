import React, { useState } from "react";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.message) {
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({ name: "", email: "", subject: "", message: "" });
            }, 4000);
        }
    };

    return (
        <main className="contact-page">
            <div className="contact-container">
                <div className="contact-header">
                    <span className="section-tag">Get in Touch</span>
                    <h1 className="contact-title">We'd Love to Hear From You</h1>
                    <p className="contact-subtitle">
                        Have a question, feedback, or a partnership inquiry? Reach out anytime and our team will respond promptly.
                    </p>
                </div>

                <div className="contact-layout">
                    {/* Contact Details Column */}
                    <div className="contact-info-card">
                        <h2 className="info-title">Contact Information</h2>
                        <p className="info-desc">
                            Fill out the form or reach us directly through any of our channels below.
                        </p>

                        <div className="contact-items-list">
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="bi bi-geo-alt-fill"></i>
                                </div>
                                <div className="contact-text">
                                    <strong>Our Location</strong>
                                    <p>Silk City of Andhra Pradesh, India</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="bi bi-telephone-fill"></i>
                                </div>
                                <div className="contact-text">
                                    <strong>Phone Support</strong>
                                    <p><a href="tel:+919600000046">+91 96XXXXXX46</a></p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="bi bi-envelope-fill"></i>
                                </div>
                                <div className="contact-text">
                                    <strong>Email Address</strong>
                                    <p><a href="mailto:support@flavorcart.com">support@flavorcart.com</a></p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <i className="bi bi-clock-fill"></i>
                                </div>
                                <div className="contact-text">
                                    <strong>Working Hours</strong>
                                    <p>Mon - Sat: 9:00 AM - 6:00 PM IST</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-social-links">
                            <span className="social-label">Follow Us:</span>
                            <div className="social-icons">
                                <a href="#instagram" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                                <a href="#twitter" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                                <a href="#facebook" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                                <a href="#linkedin" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form Column */}
                    <div className="contact-form-card">
                        <h2 className="form-title">Send Us a Message</h2>
                        
                        {submitted ? (
                            <div className="form-success-banner">
                                <i className="bi bi-check-circle-fill"></i>
                                <div>
                                    <h4>Thank you, {formData.name || "friend"}!</h4>
                                    <p>Your message has been sent successfully. We'll be in touch soon.</p>
                                </div>
                            </div>
                        ) : null}

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group-row">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name *</label>
                                    <div className="input-with-icon">
                                        <i className="bi bi-person"></i>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Your Email *</label>
                                    <div className="input-with-icon">
                                        <i className="bi bi-envelope"></i>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <div className="input-with-icon">
                                    <i className="bi bi-chat-left-text"></i>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="Order inquiry, recipe feedback, etc."
                                        value={formData.subject}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Your Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows="4"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-contact-submit">
                                <i className="bi bi-send-fill"></i>
                                <span>Send Message</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Contact;