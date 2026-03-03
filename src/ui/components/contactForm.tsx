import "../contact/contact.css";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";

interface FormData {
  name: string;
  email: string;
  company: string;
  timeline: string;
  budget: string;
  message: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    timeline: "",
    budget: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");
  const [sent, setSent] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("Sending...");

    const enrichedMessage = `${formData.message}\n\n---\nCompany: ${
      formData.company || "Not provided"
    }\nTimeline: ${formData.timeline || "Not provided"}\nBudget: ${
      formData.budget || "Not provided"
    }`;

    try {
      await emailjs.send(
        "service_wf0ua7p",
        "template_n47vto1",
        {
          name: formData.name,
          email: formData.email,
          message: enrichedMessage,
        },
        {
          publicKey: "3OzoHyZImQFGH1ULh",
        }
      );

      setStatus("Message sent successfully! I will get back to you soon.");
      setFormData({
        name: "",
        email: "",
        company: "",
        timeline: "",
        budget: "",
        message: "",
      });
      setSent(true);
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("Failed to send message. Please try again.");
    }
  };

  return (
    <div>
      {!sent ? (
        <form onSubmit={handleSubmit}>
          <div className="inputGrid twoCol">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              aria-label="Your name"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              aria-label="Your email"
              required
            />
          </div>

          <div className="inputGrid threeCol">
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company (optional)"
              aria-label="Company"
            />

            <input
              type="text"
              name="timeline"
              value={formData.timeline}
              onChange={handleChange}
              placeholder="Timeline (optional)"
              aria-label="Timeline"
            />

            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              aria-label="Budget"
            >
              <option value="">Budget (optional)</option>
              <option value="Under $5k">Under $5k</option>
              <option value="$5k - $15k">$5k - $15k</option>
              <option value="$15k - $30k">$15k - $30k</option>
              <option value="$30k+">$30k+</option>
            </select>
          </div>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me a bit about your project"
            aria-label="Project details"
            required
          />

          <button type="submit" className="submit">
            Send
          </button>
          {status && <p className="formStatus">{status}</p>}
        </form>
      ) : (
        <div className="formStatus">{status}</div>
      )}
    </div>
  );
};

export default ContactForm;
