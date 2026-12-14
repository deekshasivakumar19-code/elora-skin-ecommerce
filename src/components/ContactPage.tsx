import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Routine Guidance');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please share your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'Please include at least a brief note (10 characters minimum).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pb-10 border-b border-[#E2D9CC] mb-12"
        >
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C554E] mb-2">
            Correspondence
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#221F1D] mb-3">
            Connect with the Atelier
          </h1>
          <p className="text-base text-[#5C554E] max-w-xl">
            For ritual consultations, ingredient questions, or press inquiries,
            send us a note below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Studio Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 sm:p-8 bg-[#F3EDE3] border border-[#E2D9CC] space-y-6">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#B6945A] font-medium mb-1.5">
                  Flagship Studio
                </p>
                <p className="font-serif text-2xl text-[#221F1D]">
                  ÉLORA SKIN Mumbai
                </p>
                <p className="text-sm text-[#5C554E] mt-1 leading-relaxed">
                  14 Rope Walk Lane, Kala Ghoda
                  <br />
                  Fort, Mumbai 400001
                </p>
              </div>

              <div className="pt-5 border-t border-[#DFD3C3]">
                <p className="text-xs tracking-[0.14em] uppercase text-[#5C554E] mb-1">
                  Hours
                </p>
                <p className="text-sm text-[#221F1D]">
                  Tuesday – Sunday · 10:30 to 19:30 IST
                </p>
              </div>

              <div className="pt-5 border-t border-[#DFD3C3]">
                <p className="text-xs tracking-[0.14em] uppercase text-[#5C554E] mb-1">
                  Direct Concierge
                </p>
                <p className="text-sm text-[#221F1D]">
                  concierge@eloraskin.example
                </p>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 sm:p-10 bg-[#F3EDE3] border border-[#E2D9CC] text-center">
                <CheckCircle2
                  className="w-10 h-10 text-[#5E6D5B] mx-auto mb-4"
                  strokeWidth={1.4}
                />
                <h2 className="font-serif text-3xl text-[#221F1D] mb-2">
                  Message Received
                </h2>
                <p className="text-sm text-[#5C554E] max-w-md mx-auto mb-6">
                  Thank you for reaching out to ÉLORA SKIN. This demonstration
                  form has validated and recorded your inquiry locally.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#221F1D] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 bg-[#FAF7F2] border border-[#E2D9CC] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#9E3F33]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#9E3F33]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B]"
                  >
                    <option value="Routine Guidance">Routine Guidance</option>
                    <option value="Formulation Questions">
                      Formulation Questions
                    </option>
                    <option value="Gifting & Packaging">
                      Gifting &amp; Packaging
                    </option>
                    <option value="Editorial & Press">
                      Editorial &amp; Press
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-wider text-[#5C554E] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your skin concerns or inquiry..."
                    className="w-full px-4 py-3 bg-[#F3EDE3] border border-[#E2D9CC] text-sm text-[#221F1D] focus:outline-none focus:border-[#5E6D5B] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#9E3F33]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#221F1D] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#3A3532] transition-colors cursor-pointer"
                >
                  Send Correspondence
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
