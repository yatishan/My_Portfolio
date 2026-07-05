"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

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
        "Kf9I_uHZzbK-91t4I"
      );

      setStatusMessage({
        type: "success",
        text: "Message sent successfully! I will get back to you soon.",
      });
      formRef.current.reset(); 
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
    <section className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100 dark:border-slate-900" id="contact">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Left Side: Text Info */}
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
            Have a project in mind, a position to fill, or just want to say hi? Drop a message and let's build something great together.
          </p>
          <div className="pt-4">
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wider block mb-1">Direct Email</span>
            <a href="mailto:yatishan54@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              yatishan54@gmail.com
            </a>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <form ref={formRef} onSubmit={sendEmail} className="md:col-span-7 space-y-5">
          <div>
            <label htmlFor="from_name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Name
            </label>
            <input
              type="text"
              name="from_name" 
              id="from_name"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all text-sm shadow-sm"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label htmlFor="reply_to" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              name="reply_to" 
              id="reply_to"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all text-sm shadow-sm"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Message
            </label>
            <textarea
              name="message" 
              id="message"
              required
              rows={5}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all text-sm shadow-sm resize-none"
              placeholder="Tell me about your project..."
            />
          </div>

          {/* Status Message Display */}
          {statusMessage && (
            <div className={`p-4 rounded-xl text-sm font-medium ${
              statusMessage.type === "success" 
                ? "bg-green-50 text-green-800 dark:bg-green-950/30 dark:text-green-400 border border-green-200/50 dark:border-green-900/50" 
                : "bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-400 border border-red-200/50 dark:border-red-900/50"
            }`}>
              {statusMessage.text}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-medium hover:bg-slate-800 dark:hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>

      </div>
    </section>
  );
}