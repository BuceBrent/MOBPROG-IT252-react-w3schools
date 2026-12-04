import { useRef, useState } from 'react';

// Controlled inputs: text, email, textarea, select, radio, checkbox
// Uncontrolled input + refs: file input, focus management
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'project', contact: 'email', message: '', agree: false });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const nameRef = useRef(null);
  const fileRef = useRef(null);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) next.message = 'Write at least 10 characters.';
    if (!form.agree) next.agree = 'Please accept to continue.';
    setErrors(next);
    if (Object.keys(next).length) { nameRef.current?.focus(); return; }
    console.log('Submitted', form, fileRef.current?.files[0]?.name);
    setSent(true);
  };

  if (sent) return <p>Thanks, {form.name}. Your message was sent.</p>;

  return (
    <form onSubmit={onSubmit} noValidate>
      <label>Name
        <input ref={nameRef} name="name" value={form.name} onChange={onChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>
      <label>Email
        <input type="email" name="email" value={form.email} onChange={onChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>
      <label>Topic
        <select name="topic" value={form.topic} onChange={onChange}>
          <option value="project">New project</option>
          <option value="job">Job offer</option>
          <option value="other">Something else</option>
        </select>
      </label>
      <fieldset>
        <legend>Reply by</legend>
        {['email', 'phone'].map((v) => (
          <label key={v} className="inline">
            <input type="radio" name="contact" value={v} checked={form.contact === v} onChange={onChange} /> {v}
          </label>
        ))}
      </fieldset>
      <label>Message
        <textarea name="message" rows="4" value={form.message} onChange={onChange} />
        {errors.message && <span className="error">{errors.message}</span>}
      </label>
      <label>Attachment (optional)
        <input type="file" ref={fileRef} />
      </label>
      <label className="inline">
        <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} /> I agree to be contacted
      </label>
      {errors.agree && <span className="error">{errors.agree}</span>}
      <button className="btn" type="submit">Send message</button>
    </form>
  );
}
