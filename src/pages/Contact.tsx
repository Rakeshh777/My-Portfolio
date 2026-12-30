import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Mail, MapPin, Clock, Send, CheckCircle2, ArrowRight } from 'lucide-react';

const EMAIL = 'rakeshbhambhani7@gmail.com';

const contactLinks = [
  { label: 'Email', detail: EMAIL, href: `mailto:${EMAIL}`, icon: <Mail className="size-4" /> },
  { label: 'LinkedIn', detail: 'rakesh-bhambhani', href: 'https://www.linkedin.com/in/rakesh-bhambhani/', icon: 'in' },
  { label: 'GitHub', detail: 'Rakeshh777', href: 'https://github.com/Rakeshh777', icon: <Github className="size-4" /> },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
  const isFormValid = Boolean(formData.name.trim() && isEmailValid && formData.message.trim());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    setHasError(false);

    try {
      const encodedFormData = new URLSearchParams({
        'form-name': 'contact',
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedFormData.toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);

      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message', error);
      setHasError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center justify-center py-28 md:py-32 px-6 md:px-16"
    >
      <div className="max-w-4xl mx-auto w-full space-y-16">
        
        {/* Header Hero Section */}
        <div className="text-center space-y-4">
          <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-secondary opacity-80 select-none">
            Communication Channel
          </span>
          <h1 className="font-headline-xl text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight select-none filter drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]">
            Initiate Contact
          </h1>
          <p className="max-w-2xl mx-auto text-on-surface-variant/85 font-body-lg text-sm md:text-base leading-relaxed">
            Whether you are starting a project, have business inquiries or just want to say hi, my inbox is always open so feel free to reach out and I will get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Column (Left Side) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Social Nodes Card */}
            <div className="obsidian-card p-6 rounded-xl border border-white/10 bg-[#080808]/75 backdrop-blur-xl shadow-lg">
              <h3 className="font-label-md text-xs font-bold tracking-widest uppercase text-white mb-6">Social Nodes</h3>
              
              <div className="space-y-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="flex items-center gap-4 p-3.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-all group shadow-sm hover:border-white/15"
                  >
                    <div className="size-8 shrink-0 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-sm">
                      {link.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-label-md text-sm text-white font-semibold">{link.label}</p>
                      <p className="text-[10px] text-on-surface-variant/70 break-all">{link.detail}</p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                  </a>
                ))}
              </div>

              {/* Station Parameters */}
              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="size-4 text-secondary/70 mt-0.5" />
                  <div>
                    <p className="font-label-md text-xs text-white font-semibold">Base Station</p>
                    <p className="text-on-surface-variant/70 text-xs">Bangalore, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="size-4 text-secondary/70 mt-0.5" />
                  <div>
                    <p className="font-label-md text-xs text-white font-semibold">Active Hours</p>
                    <p className="text-on-surface-variant/70 text-xs">0900 - 1800 IST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Swirling Nebula Image view — desktop only; below lg the columns
                stack and this becomes filler between the details and the form. */}
            <div className="relative hidden lg:block h-44 rounded-xl overflow-hidden border border-white/10 bg-[#080808]/50 shadow-md">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIE69Xz98t-E8WmTzGSl8xIhSwrOjbpw40atirFkhaezkwti64d2tTLIIIuzZgWlkJrFt0SQ0S6PTw6Bnf-_N8wdS5KW4ADoAVngDfC0Y5ptDKVGCToe2Fgsb4LwmAN_wJCERsfRpw_OaGLqtKUNQWlHNYr6zaX6wn9vpEQESVGYO0j8lwIrv8FiWxbxY3TZBCP0OWGYbFX61MIk7X7NKOJirhu5ho1B3r2jG43ycKECr4QPEe5RyrdJALbe4Y3AdDXt-jdyvDLGD7"
                alt="Deep Space Satellite View"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-95 hover:scale-105 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />
            </div>

          </div>

          {/* Form Column (Right Side) */}
          <div className="lg:col-span-8">
            <div className="obsidian-card p-6 md:p-8 rounded-xl border border-white/10 bg-[#080808]/75 backdrop-blur-xl shadow-lg relative overflow-hidden">
              <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit} className="space-y-8">
                <input type="hidden" name="form-name" value="contact" />
                
                {/* Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Name field */}
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="peer w-full bg-transparent border-b border-white/20 py-3 text-sm text-white focus:outline-none focus:border-white transition-all focus:ring-0 px-0"
                      placeholder=" "
                    />
                    <label
                      htmlFor="name"
                      className="absolute left-0 -top-4 text-xs text-on-surface-variant/70 pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary font-medium"
                    >
                      Name
                    </label>
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="peer w-full bg-transparent border-b border-white/20 py-3 text-sm text-white focus:outline-none focus:border-white transition-all focus:ring-0 px-0"
                      placeholder=" "
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-0 -top-4 text-xs text-on-surface-variant/70 pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary font-medium"
                    >
                      Email
                    </label>
                  </div>
                </div>

                {/* Message Field */}
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="peer w-full bg-transparent border-b border-white/20 py-3 text-sm text-white focus:outline-none focus:border-white transition-all focus:ring-0 resize-none px-0"
                    placeholder=" "
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-0 -top-4 text-xs text-on-surface-variant/70 pointer-events-none transition-all duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-secondary font-medium"
                  >
                    Message
                  </label>
                </div>

                {/* CTA Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || !isFormValid}
                    className="w-full relative group bg-white text-on-primary font-label-md text-sm font-semibold py-4 rounded-lg active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.1)] cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      {!isSubmitting && <Send className="size-4 transition-transform group-hover:translate-x-1" />}
                    </span>
                    {/* Glowing scanning laser beam */}
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12" />
                  </button>
                </div>

                {hasError && (
                  <p role="alert" className="text-center text-sm text-red-300">
                    Your message could not be sent. Please try again, or email me at{' '}
                    <a href={`mailto:${EMAIL}`} className="underline hover:text-white">{EMAIL}</a>.
                  </p>
                )}

              </form>

              {/* Success Notification Animation Popup overlay inside form card */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center text-center p-6"
                  >
                    <motion.div
                      initial={{ scale: 0.8, rotate: -15 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="size-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                      <CheckCircle2 className="size-8 text-white" />
                    </motion.div>
                    <h4 className="text-white text-lg font-bold font-headline-lg-mobile">Message Sent</h4>
                    <p className="text-on-surface-variant text-xs max-w-xs mt-2 leading-relaxed">
                      Thanks for reaching out. I will get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-6 text-white hover:text-secondary text-xs font-bold hover:underline decoration-secondary cursor-pointer"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </motion.section>
  );
}
