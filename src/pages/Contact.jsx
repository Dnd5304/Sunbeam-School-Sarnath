import React, { useState } from "react";
// import { Navbar } from "../components/Navbar";
// import { Footer } from "../components/Footer";


export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      {/* <Navbar /> */}
      <main>
        {/* Header */}
        <section className="bg-primary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
            <p className="text-lg opacity-90 mt-4">
              We'd love to hear from you. Get in touch with us today!
            </p>
          </div>
        </section>

        {/* Contact Information & Form */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold mb-8 text-blue-700">Get in Touch</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="text-3xl">📍</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-blue-700">Address</h3>
                      <p className="text-gray-600">Sunbeam School</p>
                      <p className="text-gray-600">Sarnath, Varanasi</p>
                      <p className="text-gray-600">Uttar Pradesh, India</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="text-3xl">📞</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-blue-700">Phone</h3>
                      <p className="text-gray-600">+91 542-XXXXXX (Main Office)</p>
                      <p className="text-gray-600">+91 542-YYYYYY (Admissions)</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="text-3xl">✉️</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-blue-700">Email</h3>
                      <p className="text-gray-600">info@sunbeam.edu</p>
                      <p className="text-gray-600">admissions@sunbeam.edu</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="text-3xl">🕐</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-blue-700">Office Hours</h3>
                      <p className="text-gray-600">Mon - Fri: 8:00 AM - 4:00 PM</p>
                      <p className="text-gray-600">Saturday: 9:00 AM - 1:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-primary">
                <h2 className="text-3xl font-bold mb-6 text-blue-700">Send us a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-semibold">
                      ✓ Thank you! Your message has been sent successfully.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    >
                      <option value="">Select a subject</option>
                      <option value="admissions">Admissions Inquiry</option>
                      <option value="academics">Academic Programs</option>
                      <option value="facilities">Facilities & Campus</option>
                      <option value="general">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 resize-none"
                      placeholder="Your message here..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
       <section className="bg-gray-50 py-16 md:py-24">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
      Visit Our Campus
    </h2>

    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg overflow-hidden h-96 flex items-center justify-center shadow-md">
      {/* Embedded Google Map */}
      <iframe
        title="Sunbeam School Sarnath Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.458320427272!2d83.02729077534058!3d25.36041012660619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2f8e6da1427b%3A0x177a756ec8f8d96e!2sSunbeam%20School%20Sarnath!5e0!3m2!1sen!2sin!4v1730552487749!5m2!1sen!2sin"
        width="100%"
        height="100%"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-lg border-0"
      ></iframe>
    </div>

    <div className="text-center mt-6 text-gray-600">
      <p className="text-lg font-medium">📍 Sunbeam School Sarnath</p>
      <p className="text-sm">
        Plot No. 198, Overbridge, Near Ashapur Chauraha,  
        Sarnath, Varanasi, Uttar Pradesh 221007
      </p>
    </div>
  </div>
</section>


      </main>
      {/* <Footer /> */}
    </>
  );
}
