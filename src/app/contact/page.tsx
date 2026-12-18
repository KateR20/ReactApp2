"use client";

import { useState } from "react";
import type { FormEvent } from "react";

// Interactive contact page using React state
export default function Contact() {

  // State stores the contact form values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState("");

  // Prepare an email draft when the form is submitted
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Website enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    setDraft(
      `mailto:cymrukate@gmail.com?subject=${subject}&body=${body}`
    );
  }

  // Reset the form and remove the prepared draft
  function resetForm() {
    setName("");
    setEmail("");
    setMessage("");
    setDraft("");
  }

  return (
    <main className="section">

      <div className="page-heading">
        <p className="eyebrow">LET&apos;S CONNECT</p>
        <h1 className="gradient-text">Get In Touch</h1>
        <p>Have a project in mind? I would love to hear from you.</p>
      </div>

      <div className="contact-layout">

        {/* Business contact information */}
        <section className="card contact-info">
          <h2>Let&apos;s Work Together</h2>

          <h3>📧 Email</h3>
          <a href="mailto:cymrukate@gmail.com">
            cymrukate@gmail.com
          </a>

          <h3>📍 Location</h3>
          <p>Dundas, Ontario, Canada</p>

          <h3>📱 Instagram</h3>
          <a
            href="https://www.instagram.com/web_with_kate/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @web_with_kate
          </a>
        </section>

        {/* Display the email draft or contact form */}
        <section className="card">

          {draft ? (
            <div className="success-message" role="status">
              <h2>Thank you, {name}! 💜</h2>

              <p>Your email draft is ready.</p>

              <a href={draft} className="btn-primary">
                Open Email Draft
              </a>

              <button
                type="button"
                className="btn-secondary"
                onClick={resetForm}
              >
                Write Another Message
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* Name input */}
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />

              {/* Email input with format validation */}
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                title="Please enter an email address such as name@example.com"
                required
              />

              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project..."
                rows={5}
                required
              />

              <button type="submit" className="btn-primary">
                Prepare Message
              </button>

              <p className="form-note">
                This form prepares a draft in your email application.
              </p>
            </form>
          )}

        </section>
      </div>
    </main>
  );
}