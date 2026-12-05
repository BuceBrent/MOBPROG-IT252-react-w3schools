import { useRef, useState } from 'react';

const FORM_ID = 'xpprzwpw';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'project', contact: 'email', message: '', agree: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [serverError, setServerError] = useState('');
  const refs = { name: useRef(null), email: useRef(null), phone: useRef(null), message: useRef(null) };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.contact === 'phone' && form.phone.trim().length < 7) next.phone = 'Enter a valid phone number.';
    if (form.message.trim().length < 10) next.message = 'Write at least 10 characters.';
    if (!form.agree) next.agree = 'Please accept to continue.';
    setErrors(next);

    const firstError = ['name', 'email', 'phone', 'message'].find((k) => next[k]);
    if (firstError) { refs[firstError].current?.focus(); return; }
    if (Object.keys(next).length) return;

    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio message: ${form.topic} (from ${form.name})`
        })
      });

      if (res.ok) {
        setStatus('sent');
      } else {
        const data = await res.json().catch(() => ({}));
        setServerError(data.errors?.map((er) => er.message).join(' ') || data.error || `Error ${res.status}`);
        setStatus('failed');
      }
    } catch {
      setServerError('Network error. Check your connection and try again.');
      setStatus('failed');
    }
  };

  if (status === 'sent') return <p>Thanks, {form.name}. Your message was sent. Thank you for your time!</p>;

  return (
    <form onSubmit={onSubmit} noValidate>
      <label>Name
        <input ref={refs.name} name="name" value={form.name} onChange={onChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>
      <label>Email
        <input ref={refs.email} type="email" name="email" value={form.email} onChange={onChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>
      <label>Topic
        <select name="topic" value={form.topic} onChange={onChange}>
          <option value="project">New project</option>
          <option value="job">Job offer</option>
          <option value="comment">Add comment</option>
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
      {form.contact === 'phone' && (
        <label>Phone number
          <input ref={refs.phone} type="tel" name="phone" value={form.phone} onChange={onChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </label>
      )}
      <label>Message
        <textarea ref={refs.message} name="message" rows="4" value={form.message} onChange={onChange} />
        {errors.message && <span className="error">{errors.message}</span>}
      </label>
      <label className="inline">
        <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} /> I agree to be contacted
      </label>
      {errors.agree && <span className="error">{errors.agree}</span>}
      {status === 'failed' && (
        <span className="error">Could not send your message. {serverError} Please try again.</span>
      )}
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}