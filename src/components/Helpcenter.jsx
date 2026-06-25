"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import axios from "axios";
import logo from "../assets/bizlogo.png";

export default function HelpCenter() {
    const [formData, setFormData] = useState({
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const payload = {
                ...formData,
                subject: `jciamravati - ${formData.subject}`,
            };
            await axios.post("https://media.bizonance.in/mail/v1/system/help-center", payload);
            setIsSubmitted(true);
            setFormData({ email: "", subject: "", message: "" });
            setTimeout(() => setIsSubmitted(false), 3000);
        } catch (error) {
            console.error("Failed to send email:", error);
            alert("Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="h-screen bg-gradient-to-br flex items-start justify-center overflow-y-auto mb-4" style={{ height: "calc(100vh - 140px)" }}>
            <main className=" rounded-lg max-w-4xl w-full p-4 mt-10">
                <div className="flex flex-col items-center mb-10">
                    <img
                        src={logo}
                        alt="Company Logo"
                        className="h-10 md:h-12 w-auto object-contain"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Contact Information Section */}
                    <div className="space-y-6">
                        <h3 className="text-md font-semibold text-gray-900">Contact Information</h3>
                        <ContactDetail icon={<Mail size={20} />} title="Email" text="info@bizonance.in" />
                        <ContactDetail icon={<Phone size={20} />} title="Phone" text="+918956727311" />
                        {/* <ContactDetail
                            icon={<MapPin size={20} />}
                            title="Address"
                            text={
                                "2nd Floor, Opp. Vyankatesh Lawn,\nShilangan Road, Saturna,\nAmaravati, Maharashtra 444607."
                            }
                        /> */}
                    </div>

                    {/* Contact Form Section */}
                    <div>
                        <h3 className="text-md font-semibold mb-4 text-gray-900">Write your query to us</h3>
                        {isSubmitted && (
                            <div className="bg-green-50 text-green-700 border border-green-200 p-3 rounded-lg mb-4 flex items-center text-sm">
                                <CheckCircle className="w-5 h-5 mr-2 text-green-500 flex-shrink-0" />
                                <span>Thank you for your message! We'll get back to you soon.</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <InputField
                                label="Email Address"
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <InputField
                                label="Subject"
                                id="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                            <TextAreaField
                                label="Message"
                                id="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />

                            {/* 🆕 Corrected Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    "Sending..."
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Send Message
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}

// Reusable ContactDetail Component
function ContactDetail({ icon, title, text }) {
    return (
        <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 flex items-center justify-center rounded-full flex-shrink-0">
                {icon}
            </div>
            <div>
                <h4 className="text-sm font-medium text-gray-900">{title}</h4>
                <p className="text-sm text-gray-600 whitespace-pre-line mt-0.5">{text}</p>
            </div>
        </div>
    );
}

// Reusable InputField Component
function InputField({ label, id, type = "text", value, onChange, required }) {
    return (
        <div>
            <label htmlFor={id} className="block text-gray-700 font-medium mb-1.5 text-sm">
                {label}
            </label>
            <input
                type={type}
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                className="w-full text-sm border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
                required={required}
            />
        </div>
    );
}

// Reusable TextAreaField Component
function TextAreaField({ label, id, value, onChange, required }) {
    return (
        <div>
            <label htmlFor={id} className="block text-gray-700 font-medium mb-1.5 text-sm">
                {label}
            </label>
            <textarea
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                rows={4}
                className="w-full text-sm border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow resize-none"
                required={required}
            ></textarea>
        </div>
    );
}