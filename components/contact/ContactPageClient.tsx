
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Clock3,
  CheckCircle2,
  Send,
  Building2,
  LoaderCircle,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebookF,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
];

const contactDetails = [
  {
    icon: MapPin,
    label: "Our Office",
    value: "Office F7, Palkhi Aura, Dattapada Road, Borivali East Mumbai-400066, India.",
  },
  {
    icon: Mail,
    label: "Email Address",
    value: "sushrud_design@sushrud.in",
    href: "mailto:sushrud_design@sushrud.in",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: "+91 77100 30892",
    href: "tel:+917710030892",
  },
  {
    icon: Clock3,
    label: "Working Hours",
    value: "Monday – Saturday 10:00 AM – 6:00 PM",
  },
];

const projectTypes = [
  "Architecture",
  "Interior Design",
  "Project Management Consultancy",
  "Evaluation",
  "Liaisoning",
  "Other",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function ContactPageClient() {
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  
const handleSubmit = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setIsSending(true);
  setSubmitted(false);
  setError("");

  const form = event.currentTarget;

  try {
    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error(
        "EmailJS configuration is missing. Check your .env.local file."
      );
    }

    const formData = new FormData(form);

    formData.append("service_id", serviceId);
    formData.append("template_id", templateId);
    formData.append("user_id", publicKey);

    const response = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send-form",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage || "Email sending failed.");
    }

    setSubmitted(true);
    form.reset();

  } catch (err) {
    console.error("EmailJS Error:", err);

    setError(
      "Unable to send your enquiry. Please try again later."
    );
  } finally {
    setIsSending(false);
  }
};


  return (
    <main className="overflow-hidden bg-[#f5f2ec] text-[#191a17]">

      {/* INTRODUCTION */}
      <section className="relative px-5 pb-12 pt-32 sm:px-8 md:pb-16 md:pt-40 lg:px-16">
        <div className="mx-auto max-w-[1400px]">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-[1px] w-10 bg-[#b58a5c]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9b754e]">
              Get In Touch
            </span>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="max-w-4xl font-serif text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.055em]">
                Let&apos;s create
                <br />
                <span className="italic text-[#b58a5c]">
                  something
                </span>{" "}
                meaningful.
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-md lg:pb-2"
            >
              <p className="text-sm leading-8 text-[#77736c] md:text-base">
                Have a project in mind? We would love to hear
                about it. Connect with Sushrud Designs and let&apos;s
                transform your vision into thoughtfully designed
                spaces and meaningful outcomes.
              </p>

              <div className="mt-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b754e]">
                <span className="h-[1px] w-8 bg-[#b58a5c]" />
                Start a Conversation
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-5 pb-20 sm:px-8 lg:px-16 lg:pb-28">
        <div className="mx-auto grid max-w-[1400px] overflow-hidden border border-[#ded8ce] lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT CONTACT INFORMATION */}
          <motion.aside
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col justify-between overflow-hidden bg-[#191a17] p-7 text-[#f5f2ec] sm:p-10 lg:p-12"
          >
            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#d9a66d]/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#d9a66d]/10" />

            <div className="relative z-10">

              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d9a66d]">
                Contact Information
              </span>

              <h2 className="mt-6 max-w-sm font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                We&apos;re here to
                <span className="block italic text-[#d9a66d]">
                  listen.
                </span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#aaa69d]">
                Whether you are planning a new project or
                exploring possibilities, our team is ready
                to connect with you.
              </p>

              {/* Contact details */}
              <div className="mt-12 space-y-8">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                      }}
                      className="flex items-start gap-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d9a66d]/30 text-[#d9a66d]">
                        <Icon size={17} strokeWidth={1.5} />
                      </div>

                      <div>
                        <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#d9a66d]">
                          {item.label}
                        </p>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm leading-6 text-[#e8e4dc] transition-colors hover:text-[#d9a66d]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm leading-6 text-[#e8e4dc]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Social links */}
            <div className="relative z-10 mt-16 border-t border-white/10 pt-8">
              <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#d9a66d]">
                Follow Our Journey
              </p>

              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.1,
                        duration: 0.4,
                      }}
                      whileHover={{ y: -5 }}
                      className="flex h-11 w-11 items-center justify-center border border-white/15 text-[#d9a66d] transition-all duration-300 hover:border-[#d9a66d] hover:bg-[#d9a66d] hover:text-[#191a17]"
                    >
                      <Icon size={16} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.aside>

          {/* RIGHT ENQUIRY FORM */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="bg-[#fbfaf7] p-7 sm:p-10 lg:p-14"
          >

            <div className="mb-10">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a47b50]">
                Project Enquiry
              </span>

              <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">
                Tell us about your project.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#858078]">
                Fill in the details below and our team will
                get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Name and Email */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div className="group">
                  <label
                    htmlFor="from_name"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.17em] text-[#6d685f]"
                  >
                    Your Name *
                  </label>

                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    className="w-full border-b border-[#d9d3c9] bg-transparent py-3 text-sm text-[#191a17] outline-none transition-colors placeholder:text-[#aaa49b] focus:border-[#b58a5c]"
                  />
                </div>

                <div className="group">
                  <label
                    htmlFor="from_email"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.17em] text-[#6d685f]"
                  >
                    Email Address *
                  </label>

                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    maxLength={150}
                    className="w-full border-b border-[#d9d3c9] bg-transparent py-3 text-sm text-[#191a17] outline-none transition-colors placeholder:text-[#aaa49b] focus:border-[#b58a5c]"
                  />
                </div>

              </div>

              {/* Phone and Project Type */}
              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.17em] text-[#6d685f]"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    autoComplete="tel"
                    maxLength={20}
                    className="w-full border-b border-[#d9d3c9] bg-transparent py-3 text-sm text-[#191a17] outline-none transition-colors placeholder:text-[#aaa49b] focus:border-[#b58a5c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project_type"
                    className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.17em] text-[#6d685f]"
                  >
                    Project Type *
                  </label>

                  <select
                    id="project_type"
                    name="project_type"
                    required
                    defaultValue=""
                    className="w-full cursor-pointer border-b border-[#d9d3c9] bg-transparent py-3 text-sm text-[#77736c] outline-none transition-colors focus:border-[#b58a5c]"
                  >
                    <option value="" disabled>
                      Select project type
                    </option>

                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.17em] text-[#6d685f]"
                >
                  Tell Us About Your Project *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Share your ideas, requirements, location or project details..."
                  required
                  minLength={10}
                  maxLength={3000}
                  className="w-full resize-none border-b border-[#d9d3c9] bg-transparent py-3 text-sm leading-7 text-[#191a17] outline-none transition-colors placeholder:text-[#aaa49b] focus:border-[#b58a5c]"
                />
              </div>

              {/* Hidden metadata */}
              <input
                type="hidden"
                name="company_name"
                value="Sushrud Designs"
              />

              {/* Feedback */}
              <AnimatePresence mode="wait">
                {submitted && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0"
                    />
                    <p>
                      Thank you! Your enquiry has been sent
                      successfully. Our team will get in touch
                      with you soon.
                    </p>
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    role="alert"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <div className="flex flex-col gap-5 pt-3 sm:flex-row sm:items-center sm:justify-between">

                <p className="max-w-[220px] text-[10px] leading-5 text-[#99938a]">
                  By submitting this form, you agree to be
                  contacted regarding your enquiry.
                </p>

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={!isSending ? { y: -3 } : {}}
                  whileTap={!isSending ? { scale: 0.97 } : {}}
                  className="group flex min-h-14 items-center justify-center gap-5 bg-[#191a17] px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f5f2ec] transition-colors duration-300 hover:bg-[#b58a5c] hover:text-[#191a17] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSending ? (
                    <>
                      Sending
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </>
                  )}
                </motion.button>

              </div>

            </form>
          </motion.div>

        </div>
      </section>

      {/* BOTTOM LOCATION STRIP */}
      <section className="border-t border-[#ded8ce] px-5 py-10 sm:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-[1400px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center bg-[#eae4da] text-[#a47b50]">
              <Building2 size={21} strokeWidth={1.4} />
            </div>

            <div>
              <p className="font-serif text-xl">
                  Sushrud Designs
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[#8a8379]">
                Architecture · Design · Consultancy
              </p>
            </div>
          </div>

          <a
            href="mailto:your-email@example.com"
            className="group flex items-center gap-3 text-xs font-semibold text-[#8c6948] transition-colors hover:text-[#191a17]"
          >
            Let&apos;s discuss your next project
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </section>

    </main>
  );
}
