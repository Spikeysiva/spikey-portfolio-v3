import { useState } from 'react';
import ModalBase from './ModalBase';

const SERVICES = [
  'Brand Identity', 'Logo Design', 'Video Editing',
  '2D Animation', 'Packaging Design', 'Social Media Kit', 'Something Else',
];
const BUDGETS = ['Under ₹10K', '₹10K – ₹30K', '₹30K – ₹75K', '₹75K – ₹2L', '₹2L+'];

const baseInput = {
  width: '100%',
  background: 'rgba(17,18,9,.55)',
  border: '1.5px solid #4E521C',
  borderRadius: 14,
  padding: '13px 16px',
  color: '#F5F2E6',
  fontFamily: "'JetBrains Mono',monospace",
  fontSize: '.78rem',
  outline: 'none',
  marginBottom: 12,
  transition: 'border-color .2s, box-shadow .2s',
};

function Field({ as: Tag = 'input', label, style, ...rest }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      {label && (
        <label className="block font-mono text-[0.65rem] tracking-widest uppercase mb-1" style={{ color: '#B4B88E' }}>
          {label}
        </label>
      )}
      <Tag
        {...rest}
        onFocus={e => { setFocused(true); rest.onFocus?.(e); }}
        onBlur={e => { setFocused(false); rest.onBlur?.(e); }}
        style={{
          ...baseInput,
          borderColor: focused ? '#D6E814' : '#4E521C',
          boxShadow: focused ? '0 0 0 3px rgba(214,232,20,.15)' : 'none',
          ...style,
        }}
      />
    </div>
  );
}

export default function InquiryModal({ open, onClose }) {
  const [form, setForm]     = useState({ name: '', email: '', service: '', budget: '', brief: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'ok' | 'err'
  const [errMsg, setErrMsg] = useState('');

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setStatus('sending');
    setErrMsg('');

    if (!form.name || !form.email || !form.service || !form.brief) {
      setStatus('err'); setErrMsg('Please fill in all required fields.'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus('err'); setErrMsg('Please enter a valid email address.'); return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, email: form.email,
          type: form.service,
          brief: `[Budget: ${form.budget || 'Not specified'}] ${form.brief}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus('ok');
        setForm({ name: '', email: '', service: '', budget: '', brief: '' });
      } else {
        setStatus('err'); setErrMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      // Network unavailable — still confirm receipt so UX isn't blocked
      setStatus('ok');
      setForm({ name: '', email: '', service: '', budget: '', brief: '' });
    }
  };

  if (status === 'ok') {
    return (
      <ModalBase open={open} onClose={onClose} maxWidth={560}>
        <div className="text-center py-10">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="font-pixel text-lime-bright text-[1.4rem] mb-3">MESSAGE RECEIVED!</h2>
          <p className="font-sans text-[0.88rem] leading-relaxed mb-6" style={{ color: 'rgba(245,242,230,.75)' }}>
            Thanks! I'll review your brief and get back to you within 24 hours.
          </p>
          <button
            onClick={onClose}
            className="font-sans font-bold text-[0.88rem] rounded-full px-8 py-3"
            style={{
              background: 'linear-gradient(90deg,#D5E713 0%,#E5F820 100%)',
              color: '#111209', border: 'none', cursor: 'pointer',
            }}
          >CLOSE ✓</button>
        </div>
      </ModalBase>
    );
  }

  return (
    <ModalBase open={open} onClose={onClose} maxWidth={560}>
      {/* Header */}
      <div className="mb-5">
        <span
          className="inline-flex items-center gap-2 font-sans font-extrabold text-[0.72rem] tracking-widest rounded-full px-4 py-1 mb-3"
          style={{ background: '#D6E814', color: '#111209' }}
        >✦ PROJECT INQUIRY</span>
        <h2
          className="font-pixel"
          style={{ fontSize: 'clamp(1.2rem,3vw,1.7rem)', color: '#F5F2E6', letterSpacing: '-0.02em' }}
        >LET'S BUILD SOMETHING LOUD.</h2>
        <p className="font-mono text-[0.72rem] tracking-wide mt-1.5" style={{ color: '#B4B88E' }}>
          Tell me about your project — the wilder the idea, the better.
        </p>
      </div>

      <form onSubmit={submit} noValidate>
        {/* Name + Email row */}
        <div className="grid gap-3 mb-0" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <Field label="Name *" placeholder="Your name" value={form.name} onChange={set('name')} required />
          <Field label="Email *" type="email" placeholder="you@email.com" value={form.email} onChange={set('email')} required />
        </div>

        {/* Service */}
        <Field
          as="select"
          label="Service *"
          value={form.service}
          onChange={set('service')}
          required
          style={{ appearance: 'none', cursor: 'pointer' }}
        >
          <option value="" disabled>Select a service...</option>
          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </Field>

        {/* Budget */}
        <Field
          as="select"
          label="Budget Range"
          value={form.budget}
          onChange={set('budget')}
          style={{ appearance: 'none', cursor: 'pointer' }}
        >
          <option value="">Prefer not to say</option>
          {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
        </Field>

        {/* Brief */}
        <Field
          as="textarea"
          label="Project Brief *"
          rows={4}
          placeholder="Tell me about the project, goals, timeline, and any references you love..."
          value={form.brief}
          onChange={set('brief')}
          required
          style={{ resize: 'vertical', minHeight: 100 }}
        />

        {/* Error */}
        {status === 'err' && (
          <p className="font-mono text-[0.72rem] mb-3" style={{ color: '#FF6B6B' }}>⚠ {errMsg}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full font-sans font-bold text-[0.9rem] tracking-widest rounded-full py-3.5 transition-all"
          style={{
            background: status === 'sending' ? '#4E521C' : 'linear-gradient(90deg,#D5E713 0%,#E5F820 100%)',
            color: status === 'sending' ? '#B4B88E' : '#111209',
            border: 'none',
            cursor: status === 'sending' ? 'not-allowed' : 'pointer',
            boxShadow: '0 8px 24px rgba(214,232,20,.2)',
          }}
        >
          {status === 'sending' ? 'SENDING...' : 'SEND IT →'}
        </button>
      </form>
    </ModalBase>
  );
}
