import { useState } from "react";
import API from "../services/api";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

 const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSuccessMessage("");

    try {
      // 1. Send data to the backend
      await API.post("/contact", formData);
      
      // 2. Success state
      setSuccessMessage("Thank you! Your message has been sent successfully.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error submitting contact request:", error);
      alert("Failed to send message. Please try again later.");
    } finally {
      setSending(false);
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-6 text-slate-900 dark:text-white transition-colors duration-200">
      
      {/* Hero Section Banner */}
      <section className="py-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Contact <span className="text-violet-600 dark:text-violet-500">SkillSphere</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-5 max-w-2xl mx-auto text-lg leading-relaxed">
          Have a question, suggestion, or need support? We'd love to hear from you.
        </p>
      </section>

      {/* Main Structural Working Matrix */}
      <section className="pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Info Columns */}
        <div className="space-y-6">
          
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 transition">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 rounded-xl">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-sm text-slate-400 font-medium">Email Address</h3>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">support@skillsphere.com</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 transition">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 rounded-xl">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-sm text-slate-400 font-medium">Phone Support</h3>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">+91 98765 43210</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 transition">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 rounded-xl">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-sm text-slate-400 font-medium">Our Location</h3>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">Hyderabad, Telangana, India</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Message Box Form Panel */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 transition">
          <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Send us a Message</h2>

          {successMessage && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-xl font-medium text-sm">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={sending}
                className="w-full bg-white dark:bg-slate-950 rounded-xl p-4 text-slate-900 dark:text-white outline-none border border-slate-300 dark:border-slate-800 focus:border-violet-500 dark:focus:border-violet-500 disabled:opacity-50 transition"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={sending}
                className="w-full bg-white dark:bg-slate-950 rounded-xl p-4 text-slate-900 dark:text-white outline-none border border-slate-300 dark:border-slate-800 focus:border-violet-500 dark:focus:border-violet-500 disabled:opacity-50 transition"
              />
            </div>

            <div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                disabled={sending}
                className="w-full bg-white dark:bg-slate-950 rounded-xl p-4 text-slate-900 dark:text-white outline-none border border-slate-300 dark:border-slate-800 focus:border-violet-500 dark:focus:border-violet-500 disabled:opacity-50 transition"
              />
            </div>

            <div>
              <textarea
                rows="5"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                disabled={sending}
                className="w-full bg-white dark:bg-slate-950 rounded-xl p-4 text-slate-900 dark:text-white resize-none outline-none border border-slate-300 dark:border-slate-800 focus:border-violet-500 dark:focus:border-violet-500 disabled:opacity-50 transition"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white transition py-4 rounded-xl font-semibold flex justify-center items-center gap-3 disabled:opacity-50 cursor-pointer shadow-md shadow-violet-600/10"
            >
              <Send size={18} />
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

      </section>
    </div>
  );
};

export default ContactUs;