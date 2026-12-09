'use client';

import { useState } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      subject: String(formData.get('subject') ?? ''),
      message: String(formData.get('message') ?? ''),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error ?? 'Failed to send message.');
        return;
      }

      setStatus('sent');
      e.currentTarget.reset();
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-xs font-mono text-[#666666]">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-black/30 focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-mono text-[#666666]">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-black/30 focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="subject" className="text-xs font-mono text-[#666666]">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Project inquiry or collaboration"
          className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-black/30 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-xs font-mono text-[#666666]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about what you are building..."
          className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] placeholder:text-[#999999] focus:border-black/30 focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p className="text-xs text-red-600">{errorMessage}</p>
      )}
      {status === 'sent' && (
        <p className="text-xs text-emerald-600">
          Message sent. I will get back to you soon.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-full bg-[#111111] px-6 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
