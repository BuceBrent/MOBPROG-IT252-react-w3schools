
import { useRef, useState } from "react";

function ContactForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const subject = subjectRef.current.value.trim();
    const message = messageRef.current.value.trim();

    if (!name || !email || !subject || !message) {
      setStatus("Please complete all fields.");
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus("Opening your email application...");
    window.location.href = mailto;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        ref={nameRef}
        required
      />

      <input
        type="email"
        placeholder="Your Email"
        ref={emailRef}
        required
      />

      <input
        type="text"
        placeholder="Subject"
        ref={subjectRef}
        required
      />

      <textarea
        placeholder="Your Message"
        rows="5"
        ref={messageRef}
        required
      />

      <button type="submit" className="primary-button">
        Send Message →
      </button>

      {status && <p className="form-status">{status}</p>}
    </form>
  );
}

export default ContactForm;
