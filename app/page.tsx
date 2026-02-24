"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  const portfolioImages = [
    "/portfolio1.JPEG",
    "/portfolio2.JPEG",
    "/portfolio3.JPEG",
    "/portfolio4.JPEG",
    "/portfolio5.JPEG",
    "/portfolio6.JPEG",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" }); // Reset form
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus(null);
          setShowContactForm(false);
        }, 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Container for Hero and About transition */}
      <div className="relative" style={{ height: '200vh' }}>
        {/* Hero Section - Sticky/Pinned */}
        <section id="home" className="sticky top-0 min-h-screen z-10">
          {/* Header - Overlays hero, scrolls away with page */}
          <header className="absolute top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto">
              <Link href="#home" className="inline-block -ml-20">
                <Image
                  src="/logo.png"
                  alt="LK Living LLC"
                  width={560}
                  height={240}
                  className="h-[224px] w-auto"
                />
              </Link>
            </div>
            <nav className="absolute top-4 right-6 flex gap-8">
              <Link
                href="#home"
                className="font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                Home
              </Link>
              <Link
                href="#about"
                className="font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                About
              </Link>
              <Link
                href="#portfolio"
                className="font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="#contact"
                className="font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                Contact
              </Link>
            </nav>
          </header>

        <Image
            src="/hero-bg.jpeg"
            alt="City skyline"
            fill
            className="object-cover"
          priority
        />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 -translate-y-12">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-5xl mb-4 leading-tight">
              Your Property, Strategically Elevated
          </h1>
            <p className="text-white/95 text-xl md:text-2xl">
              LK Living Co.
            </p>
          </div>
        </section>

        {/* About Us Section - Slides over hero */}
        <section id="about" className="relative min-h-screen py-24 px-6 bg-amber-50 flex flex-col justify-center z-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col items-center text-center">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  About Us
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-12">
                  LK Living was built on the belief that property ownership should be empowering, not overwhelming. We partner with owners to deliver high-quality, dependable solutions designed to protect, enhance, and strengthen long-term asset value. Through attention to detail, clear communication, and performance-driven strategy, we help transform properties into reliable, income-producing investments.
                </p>
                <h2 id="vision" className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  Our Vision
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our vision is to redefine the rental experience by building a network of well-positioned, high-quality homes that stand out in every market we serve. As we grow, we strive to deliver exceptional value to owners through elevated operational standards while providing residents and guests with living experiences that are seamless, comfortable, and memorable.
                </p>
              </div>
              <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/phillyimage1.JPEG"
                  alt="LK Living property"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Why Choose Us Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12">
            Why Choose Us
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed text-center max-w-4xl mx-auto mb-20">
            At LK Living, we position your property to perform at its highest potential, without the stress of hands-on management. Our experienced team oversees every detail — from maintenance and daily operations to resident and guest experience — so you can enjoy consistent income without the day-to-day demands of managing on your own. We focus on protecting your asset, strengthening its earning potential, and delivering the level of care needed to help your property rise to its highest value.
          </p>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-amber-50 rounded-xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Guaranteed Monthly Income</h3>
              <p className="text-gray-600 leading-relaxed">
                Forget late payments or unreliable tenants—our guaranteed rental model ensures you receive consistent income every month, giving you peace of mind.
              </p>
            </div>
            <div className="bg-amber-50 rounded-xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Impeccable Property Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Your property stays guest-ready with our professional cleaning and maintenance team, keeping it in top condition and reducing wear and tear.
              </p>
            </div>
            <div className="bg-amber-50 rounded-xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">No Vacancy Stress</h3>
              <p className="text-gray-600 leading-relaxed">
                Avoid the headaches of tenant turnover, repainting, or extended vacancies. With LK Living, your property stays profitable and fully occupied year-round.
              </p>
            </div>
            <div className="bg-amber-50 rounded-xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Advanced Security</h3>
              <p className="text-gray-600 leading-relaxed">
                We protect your property with 24/7 video monitoring, smart locks with unique access codes, and noise detection systems, keeping you and your home safe.
              </p>
            </div>
            <div className="bg-amber-50 rounded-xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Fully Managed, Zero Effort</h3>
              <p className="text-gray-600 leading-relaxed">
                From cleaning to maintenance, we handle every detail so you can enjoy passive income without lifting a finger.
              </p>
            </div>
            <div className="bg-amber-50 rounded-xl p-8 border border-gray-100">
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Insurance Coverage & Financial Stability</h3>
              <p className="text-gray-600 leading-relaxed">
                Your investment is covered with up to $3 million in insurance, backed by our strong financial foundation, giving you consistent earnings and total peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-gray-500 text-sm uppercase tracking-widest text-center mb-2">
            Portfolio
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            A Showcase of Our Finest Homes
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioImages.map((src, i) => (
              <div key={i} className="relative h-80 rounded-lg overflow-hidden">
                <Image
                  src={src}
                  alt={`Property ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            We&apos;re here to help you maximize your property&apos;s value and success.
          </h2>
          <button
            onClick={() => setShowContactForm(!showContactForm)}
            className="px-8 py-4 bg-[#FACC15] text-gray-900 font-semibold rounded hover:bg-[#FDE047] transition-colors mb-12"
          >
            Get in Touch
          </button>

          {showContactForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white p-8 rounded-lg shadow-lg border border-gray-100 text-left"
            >
              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded text-green-800">
                  <p className="font-medium">Thank you! Your message has been sent successfully. We'll get back to you soon.</p>
                </div>
              )}
              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded text-red-800">
                  <p className="font-medium">Sorry, there was an error sending your message. Please try again later.</p>
                </div>
              )}
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-gray-900"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-gray-900"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Tell us about your property..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-gray-900 resize-y"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-[#1E293B] text-white font-semibold rounded hover:bg-[#334155] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="LK Living Co" width={32} height={32} />
            <span className="font-serif text-[#D4AF37] font-semibold">LK Living LLC</span>
          </div>
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} LK Living Co. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
