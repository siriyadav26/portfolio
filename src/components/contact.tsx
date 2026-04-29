"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/section-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "yadavsiri74@gmail.com",
    href: "mailto:yadavsiri74@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-9148056192",
    href: "tel:+919148056192",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Siri V",
    href: "https://www.linkedin.com/in/siri-v-416457313",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "siriyadav26",
    href: "https://github.com/siriyadav26",
  },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct mailto link so the email actually gets sent to yadavsiri74@gmail.com
    const subject = encodeURIComponent(`Portfolio Contact: Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    const mailtoLink = `mailto:yadavsiri74@gmail.com?subject=${subject}&body=${body}`;

    // Open the user's email client with the message pre-filled
    window.open(mailtoLink, "_blank");

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
    setIsSubmitting(false);
  };

  return (
    <SectionWrapper id="contact" className="py-20 bg-[#0f0f23]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#F64A71] mb-3"
            style={{ fontFamily: "var(--font-press-start-2p)" }}
          >
            GET IN TOUCH
          </h2>
          <div className="w-16 h-1 bg-[#F64A71] mx-auto" />
          <p className="text-[#a0a0b0] mt-4 max-w-lg mx-auto text-sm">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Form */}
          <div className="bg-[#1a1a2e] border-2 border-[#F64A71] p-6 sm:p-8 shadow-pixel">
            <h3
              className="font-bold text-[#e0e0e0] mb-6 text-xs"
              style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
            >
              SEND A MESSAGE
            </h3>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <CheckCircle2 className="size-12 text-[#F64A71] mb-3 neon-box-glow" />
                </motion.div>
                <p
                  className="font-bold text-[#F64A71] text-xs"
                  style={{ fontFamily: "var(--font-press-start-2p)" }}
                >
                  MESSAGE SENT!
                </p>
                <p className="text-[#a0a0b0] text-sm mt-2">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#e0e0e0] text-xs font-bold" style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "8px" }}>
                    NAME
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-[#0f0f23] border-2 border-[#2a2a4a] text-[#e0e0e0] rounded-none focus:border-[#F64A71] focus:ring-[#F64A71] placeholder:text-[#4a4a5a] focus:shadow-[0_0_8px_rgba(246,74,113,0.3)]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#e0e0e0] text-xs font-bold" style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "8px" }}>
                    EMAIL
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-[#0f0f23] border-2 border-[#2a2a4a] text-[#e0e0e0] rounded-none focus:border-[#F64A71] focus:ring-[#F64A71] placeholder:text-[#4a4a5a] focus:shadow-[0_0_8px_rgba(246,74,113,0.3)]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#e0e0e0] text-xs font-bold" style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "8px" }}>
                    MESSAGE
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-[#0f0f23] border-2 border-[#2a2a4a] text-[#e0e0e0] rounded-none focus:border-[#F64A71] focus:ring-[#F64A71] resize-none placeholder:text-[#4a4a5a] focus:shadow-[0_0_8px_rgba(246,74,113,0.3)]"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="retro-btn w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#F64A71] border-2 border-[#CB2821] text-white font-bold text-[10px] shadow-pixel hover:shadow-pixel-sm hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-none disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "var(--font-press-start-2p)" }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 10px #F64A71, 0 0 20px rgba(246, 74, 113, 0.4)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="size-3" />
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                </motion.button>
              </form>
            )}
          </div>

          {/* Contact Details */}
          <div className="flex flex-col justify-center">
            <h3
              className="font-bold text-[#e0e0e0] mb-6 text-xs"
              style={{ fontFamily: "var(--font-press-start-2p)", fontSize: "9px" }}
            >
              CONTACT DETAILS
            </h3>
            <div className="space-y-3">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <motion.a
                    key={detail.label}
                    href={detail.href}
                    target={detail.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      detail.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4 p-3 bg-[#1a1a2e] border border-[#2a2a4a] hover:border-[#F64A71] hover:text-[#F64A71] transition-none group"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      delay: index * 0.08,
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    whileHover={{
                      x: 4,
                      boxShadow: "0 0 8px rgba(246, 74, 113, 0.2)",
                    }}
                  >
                    <div className="flex items-center justify-center size-10 bg-[#0f0f23] border-2 border-[#F64A71] text-[#F64A71] group-hover:bg-[#F64A71] group-hover:text-white transition-none shrink-0">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-[8px] text-[#a0a0b0]" style={{ fontFamily: "var(--font-press-start-2p)" }}>
                        {detail.label}
                      </p>
                      <p className="text-sm font-medium text-[#e0e0e0]">
                        {detail.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 mt-6 text-sm text-[#a0a0b0]">
              <MapPin className="size-4 text-[#E97451]" />
              <span>Bangalore, Karnataka, India</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
