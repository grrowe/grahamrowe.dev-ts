import { useEffect } from "react";
import ContactForm from "../components/contactForm";
import { setPageMeta } from "../../utils/seo";
import "./contact.css";

function Contact() {
  useEffect(() => {
    setPageMeta(
      "Contact | Graham Rowe",
      "Get in touch with Graham Rowe about full-stack engineering projects, product builds, and consulting opportunities."
    );
  }, []);
  return (
    <section id="contactWrapper">
      <div className="contactCopy">
        <p className="eyebrow">Contact</p>
        <h3>Let&apos;s build something useful together.</h3>
        <p>
          Have a project in mind or looking to hire a full-stack engineer? Send
          me a message below or email me directly at{" "}
          <a href="mailto:grahamrowedev@gmail.com">grahamrowedev@gmail.com</a>.
        </p>
        <p className="contactMeta">
          I usually respond within 24 hours.
        </p>
      </div>

      <div className="contactForm">
        <ContactForm />
      </div>
    </section>
  );
}

export default Contact;
