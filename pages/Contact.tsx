import React, { useState, useRef, useEffect } from 'react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

interface SectionProps {
  id?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
  general?: string;
}

export const Contact = ({ id }: SectionProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  
  // Ref for managing focus for accessibility
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'success' && successRef.current) {
      successRef.current.focus();
    }
  }, [status]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: undefined,
        general: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = "Message is required";
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
        setStatus('idle'); // Ensure status isn't stuck if we were somehow submitting
        return;
    }

    setStatus('submitting');
    
    // Simulating API POST to Next.js route handler
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Form submitted:", formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setFieldErrors({});
    } catch (error) {
      console.error(error);
      setStatus('error');
      setFieldErrors(prev => ({ ...prev, general: "Failed to send message. Please try again later." }));
    }
  };

  // Helper to determine input class based on error state
  const getInputClass = (hasError: boolean) => `
    block w-full bg-black border text-white p-4 text-sm transition-colors placeholder-neutral-700 rounded-none outline-none
    ${hasError 
      ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/50' 
      : 'border-white/10 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50'
    }
  `;

  return (
    <section id={id} className="py-32 bg-black border-t border-white/5 scroll-mt-20">
      <Container>
        <Reveal>
            <div className="max-w-xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tighter">Contact Us</h2>
            <p className="text-neutral-500 text-sm uppercase tracking-widest">Questions? Reach out to the executive team.</p>
            </div>
        </Reveal>

        <Reveal delay={0.2}>
            <div className="max-w-xl mx-auto bg-neutral-900/30 p-8 md:p-12 border border-white/10">
                {status === 'success' ? (
                <div 
                    ref={successRef}
                    tabIndex={-1}
                    className="text-center py-12 focus:outline-none"
                    role="status"
                    aria-live="polite"
                >
                    <div className="w-16 h-16 border border-purple-500/30 flex items-center justify-center mx-auto mb-6 bg-purple-500/10">
                        <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2 uppercase tracking-widest">Received</h3>
                    <p className="text-neutral-500 mb-8 text-sm">Thank you for contacting the Double Degree Club.</p>
                    <Button variant="outline" onClick={() => setStatus('idle')}>Send another</Button>
                </div>
                ) : (
                <form 
                    onSubmit={handleSubmit} 
                    className="space-y-6" 
                    noValidate 
                    aria-busy={status === 'submitting'}
                >
                    <div role="group" aria-labelledby="contact-form-heading">
                        <div className="mb-6">
                            <label htmlFor="name" className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
                                Name <span className="text-purple-500" aria-hidden="true">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                aria-required="true"
                                aria-invalid={!!fieldErrors.name}
                                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                                className={getInputClass(!!fieldErrors.name)}
                                placeholder="FULL NAME"
                            />
                            {fieldErrors.name && (
                                <p id="name-error" className="mt-2 text-xs text-red-500 flex items-center" role="alert">
                                    <span className="sr-only">Error:</span>
                                    {fieldErrors.name}
                                </p>
                            )}
                        </div>

                        <div className="mb-6">
                            <label htmlFor="email" className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
                                Email <span className="text-purple-500" aria-hidden="true">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                aria-required="true"
                                aria-invalid={!!fieldErrors.email}
                                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                                className={getInputClass(!!fieldErrors.email)}
                                placeholder="EMAIL ADDRESS"
                            />
                            {fieldErrors.email && (
                                <p id="email-error" className="mt-2 text-xs text-red-500 flex items-center" role="alert">
                                    <span className="sr-only">Error:</span>
                                    {fieldErrors.email}
                                </p>
                            )}
                        </div>

                        <div className="mb-6">
                            <label htmlFor="message" className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
                                Message <span className="text-purple-500" aria-hidden="true">*</span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                aria-required="true"
                                aria-invalid={!!fieldErrors.message}
                                aria-describedby={fieldErrors.message ? "message-error" : undefined}
                                className={getInputClass(!!fieldErrors.message)}
                                placeholder="HOW CAN WE HELP?"
                            />
                            {fieldErrors.message && (
                                <p id="message-error" className="mt-2 text-xs text-red-500 flex items-center" role="alert">
                                    <span className="sr-only">Error:</span>
                                    {fieldErrors.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <div aria-live="polite">
                        {fieldErrors.general && (
                             <p className="mb-4 text-xs text-red-500 text-center uppercase tracking-widest p-2 border border-red-500/20 bg-red-500/5">
                                {fieldErrors.general}
                             </p>
                        )}
                    </div>

                    <Button 
                        type="submit" 
                        fullWidth 
                        size="lg" 
                        disabled={status === 'submitting'}
                        variant="primary"
                        className="mt-4"
                        aria-label={status === 'submitting' ? "Sending message" : "Send message"}
                    >
                        {status === 'submitting' ? 'Transmitting...' : 'Send Message'}
                    </Button>
                </form>
                )}
            </div>
        </Reveal>
      </Container>
    </section>
  );
};