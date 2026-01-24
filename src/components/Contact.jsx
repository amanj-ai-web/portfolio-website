import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faLocation, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! I will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="pt-24 sm:pt-28 pb-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
          Get In Touch
        </h2>

        <div className="grid gap-12 md:grid-cols-2 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <FontAwesomeIcon icon={faEnvelope} className="text-3xl text-black-600" />
              <p className="text-gray-700 break-all">amanj.ai.web@gmail.com</p>
            </div>
            <div className="flex items-center gap-4">
              <FontAwesomeIcon icon={faLinkedin} className="text-3xl text-black-700" />
              <p className="text-gray-700 break-all">linkedin.com/in/amanj-ai-web</p>
            </div>
            <div className="flex items-center gap-4">
              <FontAwesomeIcon icon={faPhone} className="text-3xl text-black-600" />
              <p className="text-gray-700">+91 9770358829</p>
            </div>
            <div className="flex items-center gap-4">
              <FontAwesomeIcon icon={faLocation} className="text-3xl text-black-500" />
              <p className="text-gray-700">Sagar, India</p>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black-600 focus:border-black-600 transition"
              placeholder="Your Name"
            />
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black-600 focus:border-black-600 transition"
              placeholder="your@email.com"
            />
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black-600 focus:border-black-600 transition"
              placeholder="Your message here..."
            ></textarea>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 hover:shadow-lg transition font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
