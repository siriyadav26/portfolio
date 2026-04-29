"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch {
      // Handle error silently
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 mx-auto rounded-full" />
          <p className="text-gray-500 mt-4 max-w-lg mx-auto">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-6">Send a Message</h3>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="size-12 text-teal-500 mb-3" />
                <p className="font-semibold text-gray-900">Message Sent!</p>
                <p className="text-gray-500 text-sm mt-1">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-700 text-sm">
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 text-sm">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-700 text-sm">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-white resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                >
                  <Send className="size-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Details */}
          <div className="flex flex-col justify-center">
            <h3 className="font-semibold text-gray-900 mb-6">Contact Details</h3>
            <div className="space-y-4">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <a
                    key={detail.label}
                    href={detail.href}
                    target={detail.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      detail.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center justify-center size-10 rounded-lg bg-teal-50 text-teal-600 group-hover:bg-teal-100 transition-colors shrink-0">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">{detail.label}</p>
                      <p className="text-sm font-medium text-gray-900">
                        {detail.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 mt-6 text-sm text-gray-500">
              <MapPin className="size-4" />
              <span>Bangalore, Karnataka, India</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
