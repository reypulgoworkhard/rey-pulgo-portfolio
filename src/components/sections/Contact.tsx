'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { contactContent, personalInfo } from '@/data/portfolio';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { NewsletterSignup } from '@/components/ui/NewsletterSignup';
import { cn, isValidEmail, isValidPhone } from '@/lib/utils';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  ecommercePlatform: string;
  dataVolume: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    ecommercePlatform: '',
    dataVolume: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        break;
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!isValidEmail(value)) return 'Please enter a valid email address';
        break;
      case 'phone':
        if (value.trim() && !isValidPhone(value)) return 'Please enter a valid phone number';
        break;
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 20) return 'Message must be at least 20 characters';
        break;
    }
    return undefined;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof FormData]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formId = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID;
      if (!formId) throw new Error('missing form id');
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('submission failed');
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: '',
        ecommercePlatform: '',
        dataVolume: '',
        service: '',
        budget: '',
        timeline: '',
        message: '',
      });
      setTouched({});
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      projectType: '',
      ecommercePlatform: '',
      dataVolume: '',
      service: '',
      budget: '',
      timeline: '',
      message: '',
    });
    setErrors({});
    setTouched({});
    setSubmitStatus('idle');
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-32"
      aria-labelledby="contact-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="relative section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-card border border-border text-accent text-caption font-medium uppercase tracking-wider mb-6">
            <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h4M8 12l2-2m0 4l-2-2m-6 4h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Let's Work Together
          </span>
          <h2 id="contact-heading" className="font-heading text-display-xl font-bold text-text-primary mb-6">
            Ready to <span className="text-accent">Start a Conversation?</span>
          </h2>
          <p className="font-body text-body-lg text-text-secondary leading-relaxed">
            {contactContent.intro}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Card variant="elevated" padding="lg" className="h-full">
              <CardHeader className="mb-8">
                <h3 className="font-heading text-display-lg font-semibold text-text-primary">
                  Let's Talk About Your Project
                </h3>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="font-body text-body-base text-text-secondary leading-relaxed">
                  {contactContent.description}
                </p>

                {/* Contact Methods */}
                <div className="space-y-4">
                  {contactContent.methods.map((method, index) => (
                    <motion.div
                      key={`contact-method-${index}`}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
                    >
                      <a
                        href={method.href}
                        className={cn(
                          'flex items-center gap-4 p-4 rounded-xl bg-primary-secondary/50 border border-border',
                          'hover:border-accent/50 hover:bg-primary-secondary transition-all duration-fast',
                          'group'
                        )}
                      >
                        <div className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-normal',
                          'group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(245,93,10,0.3)]',
                          method.iconBg
                        )}>
                          <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={method.icon} />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-caption text-text-muted uppercase tracking-wider">
                            {method.label}
                          </p>
                          <p className="font-body text-body-base font-medium text-text-primary truncate">
                            {method.value}
                          </p>
                        </div>
                        <svg className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </motion.div>
                  ))}
                </div>

                {/* Availability */}
                <div className="pt-6 border-t border-border">
                  <h4 className="font-heading text-display-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Availability
                  </h4>
                  <div className="space-y-2">
                    {contactContent.availability.map((item, index) => (
                      <motion.div
                        key={`availability-${index}`}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.08 }}
                        className="font-body text-body-sm text-text-secondary flex items-center gap-3"
                      >
                        <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <Card variant="default" padding="lg">
              <CardHeader className="mb-8">
                <h3 className="font-heading text-display-lg font-semibold text-text-primary">
                  Send a Message
                </h3>
                <p className="font-body text-body-base text-text-secondary mt-2">
                  Fill out the form and I'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Success/Error Messages */}
                  <AnimatePresence mode="wait">
                    {submitStatus === 'success' && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400"
                        role="alert"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <p className="font-body text-body-sm font-medium">Message Sent Successfully!</p>
                            <p className="font-body text-caption text-green-300 mt-0.5">
                              Thank you for reaching out. I'll get back to you within 24 hours.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {submitStatus === 'error' && (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400"
                        role="alert"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <p className="font-body text-body-sm">
                            Something went wrong. Please try again or email me directly at{' '}
                            <a href="mailto:reypulgoworkhard@gmail.com" className="underline hover:text-accent">
                              reypulgoworkhard@gmail.com
                            </a>
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Project Type Selector (first step) */}
                  <div>
                    <label htmlFor="projectType" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                      What are you building?
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className={cn(
                        'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                        'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                        'border-border hover:border-border-light'
                      )}
                      disabled={isSubmitting}
                    >
                      <option value="">Select a project type</option>
                      {contactContent.formOptions.projectTypes.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    {formData.projectType && (
                      <p className="mt-1.5 font-body text-caption text-text-muted">
                        {contactContent.formOptions.projectTypes.find(o => o.value === formData.projectType)?.description}
                      </p>
                    )}
                  </div>

                  {/* Conditional: E-commerce platform */}
                  <AnimatePresence>
                    {formData.projectType === 'ecommerce' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="ecommercePlatform" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                          E-commerce Platform
                        </label>
                        <select
                          id="ecommercePlatform"
                          name="ecommercePlatform"
                          value={formData.ecommercePlatform}
                          onChange={handleChange}
                          className={cn(
                            'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                            'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                            'border-border hover:border-border-light'
                          )}
                          disabled={isSubmitting}
                        >
                          <option value="">Select a platform</option>
                          {contactContent.formOptions.ecommercePlatforms.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Conditional: AI data volume */}
                  <AnimatePresence>
                    {formData.projectType === 'ai' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="dataVolume" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                          Expected Data Volume
                        </label>
                        <select
                          id="dataVolume"
                          name="dataVolume"
                          value={formData.dataVolume}
                          onChange={handleChange}
                          className={cn(
                            'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                            'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                            'border-border hover:border-border-light'
                          )}
                          disabled={isSubmitting}
                        >
                          <option value="">Select data volume</option>
                          {contactContent.formOptions.dataVolumes.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Row 1: Name & Email */}
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                        Full Name <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={cn(
                          'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                          'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                          'placeholder:text-text-muted',
                          errors.name && touched.name
                            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-border hover:border-border-light'
                        )}
                        placeholder="Your name"
                        aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                        aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                        disabled={isSubmitting}
                      />
                      {errors.name && touched.name && (
                        <motion.p
                          id="name-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-1.5 font-body text-caption text-red-400 flex items-center gap-1"
                          role="alert"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                        Email Address <span className="text-accent" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={cn(
                          'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                          'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                          'placeholder:text-text-muted',
                          errors.email && touched.email
                            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-border hover:border-border-light'
                        )}
                        placeholder="you@company.com"
                        aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                        aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                        disabled={isSubmitting}
                      />
                      {errors.email && touched.email && (
                        <motion.p
                          id="email-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-1.5 font-body text-caption text-red-400 flex items-center gap-1"
                          role="alert"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          {errors.email}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Phone & Company */}
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={cn(
                          'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                          'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                          'placeholder:text-text-muted',
                          errors.phone && touched.phone
                            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-border hover:border-border-light'
                        )}
                        placeholder="+63 9XX XXX XXXX"
                        aria-invalid={errors.phone && touched.phone ? 'true' : 'false'}
                        aria-describedby={errors.phone && touched.phone ? 'phone-error' : undefined}
                        disabled={isSubmitting}
                      />
                      {errors.phone && touched.phone && (
                        <motion.p
                          id="phone-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-1.5 font-body text-caption text-red-400 flex items-center gap-1"
                          role="alert"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          {errors.phone}
                        </motion.p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className={cn(
                          'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                          'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                          'placeholder:text-text-muted',
                          'border-border hover:border-border-light'
                        )}
                        placeholder="Your company name"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  {/* Row 3: Service & Budget */}
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="service" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                        Service Interested In
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={cn(
                          'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                          'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                          'border-border hover:border-border-light'
                        )}
                        disabled={isSubmitting}
                      >
                        <option value="">Select a service</option>
                        {contactContent.formOptions.services.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                        Project Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={cn(
                          'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                          'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                          'border-border hover:border-border-light'
                        )}
                        disabled={isSubmitting}
                      >
                        <option value="">Select budget range</option>
                        {contactContent.formOptions.budgets.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Timeline */}
                  <div>
                    <label htmlFor="timeline" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                      Project Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className={cn(
                        'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast',
                        'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                        'border-border hover:border-border-light'
                      )}
                      disabled={isSubmitting}
                    >
                      <option value="">Select timeline</option>
                      {contactContent.formOptions.timelines.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block font-body text-body-sm font-medium text-text-primary mb-2">
                      Project Details <span className="text-accent" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={5}
                      className={cn(
                        'w-full px-4 py-3 rounded-xl bg-primary-secondary border transition-colors duration-fast resize-none',
                        'focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent',
                        'placeholder:text-text-muted',
                        errors.message && touched.message
                          ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-border hover:border-border-light'
                      )}
                      placeholder="Tell me about your project, goals, challenges, and what you're looking to achieve..."
                      aria-invalid={errors.message && touched.message ? 'true' : 'false'}
                      aria-describedby={errors.message && touched.message ? 'message-error' : 'message-hint'}
                      disabled={isSubmitting}
                    />
                    <p id="message-hint" className="mt-1.5 font-body text-caption text-text-muted">
                      Minimum 20 characters. Be as detailed as possible for a better response.
                    </p>
                    {errors.message && touched.message && (
                      <motion.p
                        id="message-error"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 font-body text-caption text-red-400 flex items-center gap-1"
                        role="alert"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {errors.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="flex-1"
                      isLoading={isSubmitting}
                      rightIcon={<span>→</span>}
                    >
                      Send Message
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="lg"
                      className="flex-1"
                      onClick={handleReset}
                      disabled={isSubmitting}
                    >
                      Clear Form
                    </Button>
                  </div>

                  {/* Privacy Note */}
                  <p className="font-body text-caption text-text-muted text-center">
                    By submitting this form, you agree to our{' '}
                    <a href="#" className="text-accent hover:underline">Privacy Policy</a>
                    {' '}and consent to being contacted regarding your inquiry.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Alternative Contact CTA */}
        <motion.div
          className="mt-16 lg:mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        >
          <div className="mb-12">
            <NewsletterSignup />
          </div>
          <div className="bg-primary-card border border-border rounded-2xl p-8 lg:p-12 max-w-3xl mx-auto">
            <h3 className="font-heading text-display-lg font-bold text-text-primary mb-4">
              Prefer a Direct Conversation?
            </h3>
            <p className="font-body text-body-lg text-text-secondary mb-8 max-w-xl mx-auto">
              Skip the form and book a discovery call directly. We'll discuss your needs, explore fit, and outline next steps — no obligation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={personalInfo.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-body-lg px-8 py-4"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book a Discovery Call
              </a>
              <a
                href="mailto:reypulgoworkhard@gmail.com"
                className="btn-secondary text-body-lg px-8 py-4"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Me Directly
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}