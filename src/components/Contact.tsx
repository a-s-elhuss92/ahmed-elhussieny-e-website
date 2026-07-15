/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioData } from '../data';
import { Send, CheckCircle2, Mail, FileSpreadsheet, MessageSquare, Terminal } from 'lucide-react';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const { email } = portfolioData.personalInfo;

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Recruitment & Hiring',
    message: ''
  });
  
  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [inboxMessages, setInboxMessages] = useState<ContactMessage[]>([]);
  const [shakeFields, setShakeFields] = useState(false);

  // Load existing mock messages from local storage to demonstrate persistent user-submitted logs
  useEffect(() => {
    const saved = localStorage.getItem('ahmed_portfolio_inbox');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Filter out the old seed message if present
        const filtered = parsed.filter((m: any) => m.id !== 'seed-1');
        setInboxMessages(filtered);
        localStorage.setItem('ahmed_portfolio_inbox', JSON.stringify(filtered));
      } catch (e) {
        // Fallback
      }
    } else {
      setInboxMessages([]);
      localStorage.setItem('ahmed_portfolio_inbox', JSON.stringify([]));
    }
  }, []);

  // Listen to Course Inquiry Custom Events
  useEffect(() => {
    const handleInquiry = (e: Event) => {
      const customEvent = e as CustomEvent<{ title: string; platform: string }>;
      if (customEvent.detail) {
        const { title, platform } = customEvent.detail;
        setFormData((prev) => ({
          ...prev,
          subject: 'Curriculum & Syllabus Discussion',
          message: `Hi Ahmed,\n\nI am interested in your training course:\n"${title}" (published on ${platform}).\n\nPlease let me know when the next enrollment cohort starts or if we can customize this courseware for corporate/institutional training.\n\nBest regards!`
        }));
        setFormErrors((prev) => ({
          ...prev,
          message: ''
        }));
      }
    };

    window.addEventListener('course-inquiry', handleInquiry);
    return () => {
      window.removeEventListener('course-inquiry', handleInquiry);
    };
  }, []);

  // Form Validation
  const validateForm = () => {
    let isValid = true;
    const errors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      errors.name = 'Please provide your full name.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email format.';
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = 'Please write a message description.';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Please provide a slightly longer message description (min 10 characters).';
      isValid = false;
    }

    setFormErrors(errors);
    if (!isValid) {
      setShakeFields(true);
      setTimeout(() => setShakeFields(false), 500);
    }
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Build the new contact record
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    // Save locally
    const updatedMessages = [newMessage, ...inboxMessages];
    setInboxMessages(updatedMessages);
    localStorage.setItem('ahmed_portfolio_inbox', JSON.stringify(updatedMessages));

    // Reset Form
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: 'Recruitment & Hiring',
      message: ''
    });

    // Clear submission toast after 4 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 4500);
  };

  // Clear simulated inbox cache
  const handleClearInbox = () => {
    localStorage.removeItem('ahmed_portfolio_inbox');
    setInboxMessages([]);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-transparent border-b border-bento-border/40 scroll-mt-12 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let's Collaborate on Technical Training
          </h2>
          <p className="mt-4 font-sans text-lg text-slate-400">
            Reach out regarding educational consultant invitations, university assistantship vacancies, workshop machinery advisory, or direct recruitment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Contact details & quick contact form */}
          <div className="lg:col-span-7 bg-slate-900/45 border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-sm bento-glow">
            
            <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center space-x-2">
              <Mail className="h-5 w-5 text-emerald-400" />
              <span>Inquiry Submission Intake</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name-input" className="text-xs font-mono font-bold text-slate-400 uppercase">
                    Your Full Name
                  </label>
                  <motion.input
                    animate={formErrors.name && shakeFields ? { x: [-5, 5, -5, 5, -2, 2, 0] } : { x: 0 }}
                    transition={{ duration: 0.4 }}
                    type="text"
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. John Doe"
                    className={`w-full rounded-lg border bg-slate-950 px-3.5 py-2 text-sm text-slate-200 transition-colors focus-ring focus:border-emerald-500 ${
                      formErrors.name ? 'border-red-500 bg-red-950/10 focus:ring-red-950/40' : 'border-slate-800 focus:ring-emerald-950/40'
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-[11px] text-red-400 font-sans mt-1">{formErrors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email-input" className="text-xs font-mono font-bold text-slate-400 uppercase">
                    Email Address
                  </label>
                  <motion.input
                    animate={formErrors.email && shakeFields ? { x: [-5, 5, -5, 5, -2, 2, 0] } : { x: 0 }}
                    transition={{ duration: 0.4 }}
                    type="email"
                    id="email-input"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="johndoe@example.com"
                    className={`w-full rounded-lg border bg-slate-950 px-3.5 py-2 text-sm text-slate-200 transition-colors focus-ring focus:border-emerald-500 ${
                      formErrors.email ? 'border-red-500 bg-red-950/10 focus:ring-red-950/40' : 'border-slate-800 focus:ring-emerald-950/40'
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-[11px] text-red-400 font-sans mt-1">{formErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject-input" className="text-xs font-mono font-bold text-slate-400 uppercase">
                  Reason for Inquiry
                </label>
                <select
                  id="subject-input"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-slate-200 transition-colors focus-ring focus:border-emerald-500 focus:ring-emerald-950/40"
                >
                  <option value="Recruitment & Hiring" className="bg-slate-950 text-slate-200">Recruitment & Hiring / Employment Opportunities</option>
                  <option value="Curriculum & Syllabus Discussion" className="bg-slate-950 text-slate-200">Curriculum & Syllabus Consultation</option>
                  <option value="Automotive Mechanical Advisory" className="bg-slate-950 text-slate-200">Automotive Mechanical / Workshop Design</option>
                  <option value="Student Questions / Feedback" className="bg-slate-950 text-slate-200">Student Laboratory Questions</option>
                  <option value="General Mechanical Discussion" className="bg-slate-950 text-slate-200">General Technical Discussion</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message-input" className="text-xs font-mono font-bold text-slate-400 uppercase">
                  Your Detailed Message
                </label>
                <motion.textarea
                  animate={formErrors.message && shakeFields ? { x: [-5, 5, -5, 5, -2, 2, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  id="message-input"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Outline the specifications of your educational project or hiring inquiry..."
                  className={`w-full rounded-lg border bg-slate-950 px-3.5 py-2 text-sm text-slate-200 transition-colors focus-ring focus:border-emerald-500 ${
                    formErrors.message ? 'border-red-500 bg-red-950/10 focus:ring-red-950/40' : 'border-slate-800 focus:ring-emerald-950/40'
                  }`}
                />
                {formErrors.message && (
                  <p className="text-[11px] text-red-400 font-sans mt-1">{formErrors.message}</p>
                )}
              </div>

              {/* Submit Trigger Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <span className="text-[11px] text-slate-400 font-sans flex items-center">
                  <span className="h-2 w-2 rounded-full bg-bento-accent mr-1.5 animate-pulse transition-colors duration-500" />
                  Your direct link: <strong className="ml-1 text-slate-300">{email}</strong>
                </span>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-lg bg-bento-accent hover:bg-bento-accent-hover text-slate-950 font-bold px-5 py-2.5 text-sm transition-all focus-ring cursor-pointer duration-500"
                >
                  <Send className="h-4 w-4 text-slate-950" />
                  <span>Transmit Message</span>
                </button>
              </div>

            </form>

            {/* Submission confirmation banner */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 bg-bento-accent/10 border border-bento-accent/30 rounded-lg p-4 flex items-start space-x-3 transition-colors duration-500"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-display font-bold text-xs text-emerald-400 block">Message Logged Successfully</span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      Your inquiry has been stored inside the localized simulated portfolio inbox cache (see terminal output on the right panel). Thank you for collaborating!
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* RIGHT: Local simulated Portfolio Inbox Feed (Terminal theme) */}
          <div className="lg:col-span-5 bg-slate-900/45 border border-slate-800/80 rounded-2xl p-6 shadow-xl flex flex-col justify-between text-white self-stretch min-h-[500px] bento-glow">
            
            <div className="space-y-4 flex-1 overflow-y-auto max-h-[440px] pr-2 font-mono text-[11px] text-slate-400">
              
              {/* Terminal Title */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <Terminal className="h-4 w-4 text-emerald-400" />
                  <span className="font-mono text-xs font-bold text-slate-300">
                    PORTFOLIO_INBOX.LOG
                  </span>
                </div>
                <div className="flex space-x-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                </div>
              </div>

              <div className="space-y-3">
                <p>&gt; cat inbox_cache.json</p>
                <p className="text-slate-500">Retrieving offline portfolio feedback log records...</p>
              </div>

              {/* Message Feed list */}
              <div className="space-y-4">
                {inboxMessages.length === 0 ? (
                  <div className="text-center py-12 text-slate-600 font-mono text-[11px]">
                    -- NO LOCAL INBOX RECORDS DETECTED --
                  </div>
                ) : (
                  inboxMessages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2 relative group hover:border-slate-700 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-display font-bold text-white text-xs block">
                            {msg.name}
                          </span>
                          <span className="font-mono text-[9px] text-slate-500 block">
                            {msg.email}
                          </span>
                        </div>
                        <span className="font-mono text-[9px] text-slate-500">
                          {msg.timestamp}
                        </span>
                      </div>

                      <div className="bg-slate-900 border border-slate-850 rounded p-2 text-[10px] text-slate-300 font-sans leading-relaxed">
                        <strong className="font-mono text-[9px] text-emerald-400 block mb-1 uppercase tracking-wider">
                          [{msg.subject}]
                        </strong>
                        {msg.message}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

            </div>

            {/* Clear option */}
            {inboxMessages.length > 0 && (
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-500">
                <span>Stored local cache count: {inboxMessages.length}</span>
                <button
                  onClick={handleClearInbox}
                  className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                >
                  Clear Local Inbox Log
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
