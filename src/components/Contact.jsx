import React from "react";
import connectGif from "../assets/images/lets-connect.gif";
import "../assets/contact.css";
import { SOCIAL_LINKS } from "../assets/services/links"; // import links

function Contact() {
    return (
        <section id="contact" className="py-5 bg-dark text-white">
            <div className="container">
                <div className="row align-items-center gy-4">

                    {/* Left Column: GIF + Text + Social Icons */}
                    <div className="col-md-6 d-flex flex-column align-items-center align-items-md-start">
                        <img
                            src={connectGif}
                            alt="Let's Connect"
                            className="img-fluid mb-3 contact-gif"
                            style={{ maxHeight: 320 }}
                        />
                        <h2 className="fw-bold mb-2">Let’s talk</h2>

                        {/* Social Icons */}
                        <div className="social-links d-flex justify-content-center mt-3 gap-3">
                            <a
                                href={SOCIAL_LINKS.facebook}
                                className="text-white fs-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bi bi-facebook"></i>
                            </a>

                            <a
                                href={SOCIAL_LINKS.linkedin}
                                className="text-white fs-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bi bi-linkedin"></i>
                            </a>

                            <a
                                href={SOCIAL_LINKS.whatsapp}
                                className="text-white fs-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bi bi-whatsapp"></i>
                            </a>

                            <a
                                href={SOCIAL_LINKS.twitter}
                                className="text-white fs-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bi bi-twitter"></i>
                            </a>
                        </div>

                        <p className="lead mb-4 text-center text-md-start mt-3">
                            To request a quote or want to meet up for coffee, contact us directly or fill out the form and I will get back to you promptly.
                        </p>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="col-md-6">
                        <div className="contact-card card p-4 shadow-sm">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label fw-semibold">Name</label>
                                    <input type="text" className="form-control" id="name" placeholder="Your Name" />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label fw-semibold">Email</label>
                                    <input type="email" className="form-control" id="email" placeholder="Your Email" />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="message" className="form-label fw-semibold">Message</label>
                                    <textarea className="form-control" id="message" rows="5" placeholder="Type something if you want..."></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary w-100 rounded-pill">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;
