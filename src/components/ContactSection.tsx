import React, { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim()) nextErrors.message = 'Please write a brief message.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#F4F7FB] py-20 lg:py-24 border-t border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A1628] tracking-tight">
              Get in Touch
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Open to connecting around Artificial Intelligence engineering, Python development,
              Agentic AI exploration, and collaborative learning opportunities.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={CONTACT_DATA.emailHref}
                className="w-full text-left rounded-xl border border-slate-200/90 bg-white p-4 flex items-center gap-4 hover:border-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span className="w-10 h-10 rounded-lg bg-[#060E1F] text-sky-300 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">Email</p>
                  <p className="text-sm font-medium text-[#0A1628] truncate">
                    {CONTACT_DATA.emailLabel}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_DATA.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left rounded-xl border border-slate-200/90 bg-white p-4 flex items-center gap-4 hover:border-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span className="w-10 h-10 rounded-lg bg-[#060E1F] text-sky-300 flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">LinkedIn</p>
                  <p className="text-sm font-medium text-[#0A1628] truncate">
                    {CONTACT_DATA.linkedinLabel}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_DATA.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left rounded-xl border border-slate-200/90 bg-white p-4 flex items-center gap-4 hover:border-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span className="w-10 h-10 rounded-lg bg-[#060E1F] text-sky-300 flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">GitHub</p>
                  <p className="text-sm font-medium text-[#0A1628] truncate">
                    {CONTACT_DATA.githubLabel}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200/90 bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#0A1628]">
                    Message Recorded
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Thank you, {formData.name}. Your message regarding &ldquo;{formData.subject}
                    &rdquo; has been validated in this portfolio preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                      setErrors({});
                    }}
                    className="mt-6 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#060E1F] text-white hover:bg-[#0D2147] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0A1628]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0A1628]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#0A1628]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      placeholder="Topic or inquiry"
                      className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0A1628]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-1 flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#060E1F] text-white hover:bg-[#0D2147] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
