'use client';
import { useState } from 'react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        travelType: 'general'
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                travelType: 'general'
            });
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactMethods = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            title: "Call Us",
            description: "Speak directly with our travel experts",
            details: "+1 (555) 123-4567",
            link: "tel:+15551234567"
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            title: "Email Us",
            description: "Send us your queries anytime",
            details: "hello@travelexplorer.com",
            link: "mailto:hello@travelexplorer.com"
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            title: "Visit Us",
            description: "Meet us at our office",
            details: "123 Travel Street, Adventure City, AC 12345",
            link: "https://maps.google.com"
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: "Office Hours",
            description: "We're here to help you",
            details: "Mon - Sun: 8:00 AM - 10:00 PM",
            link: "#"
        }
    ];

    const travelTypes = [
        { value: 'general', label: 'General Inquiry' },
        { value: 'booking', label: 'Booking Assistance' },
        { value: 'custom', label: 'Custom Package' },
        { value: 'group', label: 'Group Travel' },
        { value: 'corporate', label: 'Corporate Travel' },
        { value: 'support', label: 'Customer Support' }
    ];

    return (
        <div className="min-h-screen bg-[#E7E6E6]">
            {/* Header */}

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-[#05073C] via-[#1a1f5c] to-[#EB662B] text-white py-20 md:py-28 lg:py-32 overflow-hidden">
                {/* Enhanced Background Elements */}
                <div className="absolute inset-0">
                    {/* Animated Gradient Orbs */}
                    <div className="absolute top-1/4 -left-10 w-72 h-72 bg-[#EB662B] rounded-full opacity-10 blur-3xl animate-float-slow"></div>
                    <div className="absolute bottom-1/3 -right-10 w-96 h-96 bg-[#FF9B63] rounded-full opacity-5 blur-3xl animate-float-slower"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#0A0F5C] rounded-full opacity-20 blur-2xl"></div>

                    {/* Grid Pattern */}
                    <div className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: `
             linear-gradient(90deg, #EB662B 1px, transparent 1px),
             linear-gradient(180deg, #EB662B 1px, transparent 1px)
           `,
                            backgroundSize: '50px 50px',
                            maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
                        }}>
                    </div>

                    {/* Floating Particles */}
                    <div className="absolute inset-0">
                        {[...Array(15)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-1 h-1 bg-[#EB662B] rounded-full opacity-30"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    animation: `float-particle ${15 + i * 2}s infinite ${i * 0.5}s`
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto text-center">

                        {/* Premium Badge */}
                        <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3 mb-8 group hover:bg-white/15 transition-all duration-500 cursor-pointer">
                            <div className="flex items-center space-x-3">
                                <div className="relative">
                                    <div className="w-4 h-4 bg-[#EB662B] rounded-full animate-ping absolute"></div>
                                    <div className="w-4 h-4 bg-[#EB662B] rounded-full relative"></div>
                                </div>
                                <span className="text-[#E7E6E6] font-semibold text-sm tracking-wide">
                                    🎯 24/7 Travel Expert Support Available
                                </span>
                                <svg className="w-4 h-4 text-[#E7E6E6] transform group-hover:translate-x-1 transition-transform"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>

                        {/* Main Heading with Enhanced Typography */}
                        <div className="mb-8">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight tracking-tight">
                                Let's Create Your
                                <span className="block bg-gradient-to-r from-[#EB662B] via-[#FF9B63] to-[#EB662B] bg-clip-text text-transparent animate-gradient-x mt-4">
                                    Dream Journey
                                </span>
                            </h1>
                        </div>

                        {/* Enhanced Subtitle */}
                        <p className="text-2xl md:text-3xl lg:text-4xl text-[#E7E6E6] mb-12 max-w-4xl mx-auto leading-relaxed font-light">
                            Your adventure begins with a
                            <span className="text-[#EB662B] font-semibold mx-2 relative">
                                conversation
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#EB662B] transform scale-x-0 hover:scale-x-100 transition-transform duration-300"></span>
                            </span>
                            - let's start yours today
                        </p>

                        {/* Trust Indicators */}
                        <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
                            <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/10 hover:border-[#EB662B]/30 transition-all duration-300 group">
                                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                <span className="text-[#E7E6E6] font-medium group-hover:text-white">Instant Response</span>
                            </div>
                            <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/10 hover:border-[#EB662B]/30 transition-all duration-300 group">
                                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                                <span className="text-[#E7E6E6] font-medium group-hover:text-white">Expert Guidance</span>
                            </div>
                            <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/10 hover:border-[#EB662B]/30 transition-all duration-300 group">
                                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                                <span className="text-[#E7E6E6] font-medium group-hover:text-white">Best Price Guarantee</span>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-16">
                            <button className="group bg-gradient-to-r from-[#EB662B] to-[#FF824D] text-white px-12 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 min-w-[200px] justify-center">
                                <span>Start Planning</span>
                                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>

                            <button className="group bg-transparent border-2 border-white/30 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-[#05073C] hover:border-white transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 min-w-[200px] justify-center backdrop-blur-sm">
                                <span>Call Now</span>
                                <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </button>
                        </div>

                        {/* Live Support Status */}
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 max-w-md mx-auto">
                            <div className="flex items-center justify-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                    <span className="text-[#E7E6E6] font-medium">Live Support:</span>
                                </div>
                                <span className="text-white font-bold">Online Now</span>
                                <div className="flex space-x-1">
                                    {[...Array(3)].map((_, i) => (
                                        <div key={i} className="w-1 h-1 bg-green-400 rounded-full animate-bounce"
                                            style={{ animationDelay: `${i * 0.2}s` }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="flex flex-col items-center space-y-4">
                        <span className="text-[#E7E6E6] text-sm font-medium tracking-widest uppercase">Scroll to Explore</span>
                        <div className="w-6 h-10 border-2 border-[#EB662B] border-opacity-50 rounded-full flex justify-center">
                            <div className="w-1 h-3 bg-[#EB662B] rounded-full mt-2 animate-bounce"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Contact Information */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-24">
                                <h2 className="text-3xl font-bold text-[#05073C] mb-2">Let's Talk</h2>
                                <p className="text-[#EB662B] text-lg mb-8">How can we help you?</p>

                                <div className="space-y-6 mb-8">
                                    {contactMethods.map((method, index) => (
                                        <a
                                            key={index}
                                            href={method.link}
                                            className="flex items-start space-x-4 p-4 rounded-xl hover:bg-[#E7E6E6] transition-all duration-300 group"
                                        >
                                            <div className="text-[#EB662B] group-hover:scale-110 transition-transform">
                                                {method.icon}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-[#05073C] text-lg">{method.title}</h3>
                                                <p className="text-gray-600 text-sm mb-1">{method.description}</p>
                                                <p className="text-[#05073C] font-medium">{method.details}</p>
                                            </div>
                                        </a>
                                    ))}
                                </div>

                                {/* Emergency Contact */}
                                <div className="bg-gradient-to-r from-[#EB662B] to-[#FF9B63] rounded-xl p-6 text-white">
                                    <div className="flex items-center space-x-3 mb-3">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                        </svg>
                                        <h3 className="font-bold text-lg">Emergency Support</h3>
                                    </div>
                                    <p className="text-sm opacity-90 mb-3">24/7 assistance for travelers</p>
                                    <p className="text-xl font-bold">+1 (555) 911-TRVL</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-[#05073C] mb-3">Send us a Message</h2>
                                    <p className="text-gray-600">
                                        Fill out the form below and our team will get back to you within 24 hours.
                                    </p>
                                </div>

                                {submitStatus === 'success' && (
                                    <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
                                        <div className="flex items-center space-x-3">
                                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <div>
                                                <h3 className="font-semibold text-green-800">Message Sent Successfully!</h3>
                                                <p className="text-green-600 text-sm">We'll get back to you within 24 hours.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {submitStatus === 'error' && (
                                    <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
                                        <div className="flex items-center space-x-3">
                                            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <div>
                                                <h3 className="font-semibold text-red-800">Something went wrong!</h3>
                                                <p className="text-red-600 text-sm">Please try again later.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-[#05073C] mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent transition-all"
                                                placeholder="Enter your full name"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-[#05073C] mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent transition-all"
                                                placeholder="Enter your email address"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-[#05073C] mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent transition-all"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="travelType" className="block text-sm font-medium text-[#05073C] mb-2">
                                                Travel Interest
                                            </label>
                                            <select
                                                id="travelType"
                                                name="travelType"
                                                value={formData.travelType}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent transition-all"
                                            >
                                                {travelTypes.map(type => (
                                                    <option key={type.value} value={type.value}>
                                                        {type.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-[#05073C] mb-2">
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent transition-all"
                                            placeholder="What is this regarding?"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-[#05073C] mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent transition-all resize-none"
                                            placeholder="Tell us about your travel plans, questions, or how we can help you..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-gradient-to-r from-[#EB662B] to-[#FF9B63] text-white py-4 px-8 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Sending Message...</span>
                                            </div>
                                        ) : (
                                            'Send Message'
                                        )}
                                    </button>

                                    <p className="text-center text-gray-500 text-sm">
                                        By submitting this form, you agree to our privacy policy and terms of service.
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#05073C] mb-4">Frequently Asked Questions</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Quick answers to common questions about our services</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {[
                            {
                                question: "How far in advance should I book my trip?",
                                answer: "We recommend booking 3-6 months in advance for international trips and 1-3 months for domestic travel to get the best deals."
                            },
                            {
                                question: "Do you offer travel insurance?",
                                answer: "Yes, we offer comprehensive travel insurance options that can be added to any package for your peace of mind."
                            },
                            {
                                question: "Can you help with visa applications?",
                                answer: "Absolutely! We provide visa assistance services and guidance for all the destinations we offer."
                            },
                            {
                                question: "What is your cancellation policy?",
                                answer: "Our cancellation policy varies by package. We offer flexible options and will clearly outline the terms before booking."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="bg-[#E7E6E6] rounded-xl p-6 hover:shadow-md transition-shadow">
                                <h3 className="font-semibold text-[#05073C] text-lg mb-2">{faq.question}</h3>
                                <p className="text-gray-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;