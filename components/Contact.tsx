"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [focused, setFocused] = useState<{ [key: string]: boolean }>({});

  // Form input floating label interactions
  const handleFocus = (field: string) =>
    setFocused((prev) => ({ ...prev, [field]: true }));
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: string,
  ) => {
    if (e.target.value === "") {
      setFocused((prev) => ({ ...prev, [field]: false }));
    }
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      // REPLACE THESE STRINGS WITH YOUR ACTUAL CREDENTIALS FROM EMAILJS
      await emailjs.sendForm(
        "service_607u118",
        "template_0chyxjj",
        formRef.current,
        "Kf9I_uHZzbK-91t4I",
      );

      setStatusMessage({
        type: "success",
        text: "Message sent successfully! I will get back to you soon.",
      });
      formRef.current.reset();
      setFocused({}); // Reset floating labels
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatusMessage({
        type: "error",
        text: "Something went wrong. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-100 dark:border-slate-900 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-fade-in-bottom">
        {/* Left Panel: Content & Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Let's Connect
            </h2>
            <div className="h-1 w-20 bg-linear-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-400 dark:via-fuchsia-400 dark:to-indigo-400 rounded-full" />
          </div>

          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
            I'm actively looking for opportunities to bring my skills in Laravel
            and React.js to an engineering team. Whether you have an open junior
            position, a collaborative idea, or just want to connect, I'd love to
            hear from you!
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60">
                <svg
                  className="w-5 h-5 text-blue-600 dark:text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Direct Email
                </p>
                <a
                  href="mailto:yatishan54@gmail.com"
                  className="text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  yatishan54@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60">
                <svg
                  className="w-5 h-5 text-blue-600 dark:text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Call Me
                </p>
                <a
                  href="tel:+959891556130" /* REPLACE with your actual phone number */
                  className="text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  +95 9 891 556 130 {/* REPLACE with your display number */}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Interactive Glassmorphism Form */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="relative group p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950/40 backdrop-blur-md shadow-xl transition-all duration-500 hover:border-blue-500/20 dark:hover:border-blue-400/10 hover:shadow-[0_30px_60px_-20px_rgba(59,130,246,0.1)] dark:hover:shadow-[0_30px_60px_-20px_rgba(96,165,250,0.05)]"
          >
            {/* Ambient Background Glow Effect */}
            <div className="absolute -inset-px bg-linear-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  name="from_name"
                  id="from_name"
                  required
                  onFocus={() => handleFocus("from_name")}
                  onBlur={(e) => handleBlur(e, "from_name")}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none transition-all duration-300 focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-950 text-slate-900 dark:text-white text-sm"
                />
                <label
                  htmlFor="from_name"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm text-slate-400 dark:text-slate-500 ${
                    focused["from_name"]
                      ? "-top-2.5 bg-white dark:bg-slate-950 px-2 text-xs text-blue-600 dark:text-blue-400 font-medium"
                      : "top-3.5"
                  }`}
                >
                  Your Name
                </label>
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  name="reply_to"
                  id="reply_to"
                  required
                  onFocus={() => handleFocus("reply_to")}
                  onBlur={(e) => handleBlur(e, "reply_to")}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none transition-all duration-300 focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-950 text-slate-900 dark:text-white text-sm"
                />
                <label
                  htmlFor="reply_to"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm text-slate-400 dark:text-slate-500 ${
                    focused["reply_to"]
                      ? "-top-2.5 bg-white dark:bg-slate-950 px-2 text-xs text-blue-600 dark:text-blue-400 font-medium"
                      : "top-3.5"
                  }`}
                >
                  Email Address
                </label>
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  name="message"
                  id="message"
                  required
                  onFocus={() => handleFocus("message")}
                  onBlur={(e) => handleBlur(e, "message")}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl outline-none transition-all duration-300 focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-950 text-slate-900 dark:text-white text-sm h-32 resize-none"
                />
                <label
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none text-sm text-slate-400 dark:text-slate-500 ${
                    focused["message"]
                      ? "-top-2.5 bg-white dark:bg-slate-950 px-2 text-xs text-blue-600 dark:text-blue-400 font-medium"
                      : "top-3.5"
                  }`}
                >
                  Message
                </label>
              </div>

              {/* Status Message Display */}
              {statusMessage && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium border ${
                    statusMessage.type === "success"
                      ? "bg-green-50 text-green-800 dark:bg-green-950/20 dark:text-green-400 border-green-200/60 dark:border-green-900/40"
                      : "bg-red-50 text-red-800 dark:bg-red-950/20 dark:text-red-400 border-red-200/60 dark:border-red-900/40"
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              {/* Premium Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 dark:shadow-blue-500/10 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 group/btn"
              >
                {isSubmitting ? "Sending Message..." : "Send Message"}
                {!isSubmitting && (
                  <svg
                    className="w-4 h-4 transform transition-transform group-hover/btn:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
