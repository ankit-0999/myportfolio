import { useState, FormEvent, ChangeEvent } from "react";
import { motion } from "motion/react";
import { Send, MapPin, Mail } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = "Subject is required";
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      setStatus("Please fill in all required fields correctly.");
      return;
    }

    const form = new FormData();
    form.append("access_key", "1df4f85d-ff96-47e7-8afd-aa279ef7b652");
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("subject", formData.subject || "New Contact Form Submission");
    form.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
        setErrors({});
      } else {
        setStatus(result.message || "There was an error sending your message.");
      }
    } catch (error) {
      setStatus("An error occurred. Please try again.");
      console.error("Error:", error);
    }
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-24 bg-[#08080a] text-white scroll-mt-16 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5B04C]/25 to-transparent" />

      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-[12%] w-[460px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,176,76,0.09)_0%,_transparent_72%)] blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 p-7 sm:p-8 rounded-2xl border border-white/[0.07] bg-[#121217]/90 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#18181f] border border-[#F5B04C]/30 text-[11px] font-semibold tracking-widest uppercase text-[#F5B04C] mb-4">
                <span>Contact</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight text-white">
                Get in{" "}
                <span className="italic bg-gradient-to-r from-[#FFD37D] via-[#F5B04C] to-[#DF8E22] bg-clip-text text-transparent pr-1">
                  Touch
                </span>
              </h2>
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                Have a question or want to work together? Drop a message and
                let&apos;s build something great!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-[#F5B04C]/35 transition-all duration-300">
                <div className="bg-[#F5B04C]/10 border border-[#F5B04C]/25 p-3 rounded-lg">
                  <Mail className="w-5 h-5 text-[#F5B04C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white">Email</h3>
                  <a
                    href="mailto:ankit.va1511@gmail.com"
                    className="text-sm text-zinc-400 hover:text-[#FFD37D] transition-colors"
                  >
                    ankit.va1511@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-[#F5B04C]/35 transition-all duration-300">
                <div className="bg-[#F5B04C]/10 border border-[#F5B04C]/25 p-3 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#F5B04C]" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white">Location</h3>
                  <p className="text-sm text-zinc-400">Patna, Bihar, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="p-7 sm:p-8 rounded-2xl border border-white/[0.07] bg-[#121217]/90"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className={`w-full px-4 py-3 rounded-xl border bg-[#0b0b0f] text-white placeholder:text-zinc-500 ${
                      errors.name ? "border-red-500" : "border-white/[0.08]"
                    } focus:border-[#F5B04C] focus:outline-none transition-colors`}
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className={`w-full px-4 py-3 rounded-xl border bg-[#0b0b0f] text-white placeholder:text-zinc-500 ${
                      errors.email ? "border-red-500" : "border-white/[0.08]"
                    } focus:border-[#F5B04C] focus:outline-none transition-colors`}
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    className={`w-full px-4 py-3 rounded-xl border bg-[#0b0b0f] text-white placeholder:text-zinc-500 ${
                      errors.subject ? "border-red-500" : "border-white/[0.08]"
                    } focus:border-[#F5B04C] focus:outline-none transition-colors`}
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border resize-none bg-[#0b0b0f] text-white placeholder:text-zinc-500 ${
                      errors.message ? "border-red-500" : "border-white/[0.08]"
                    } focus:border-[#F5B04C] focus:outline-none transition-colors`}
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer bg-gradient-to-r from-[#F7BC63] to-[#EE9E30] hover:from-[#FAD089] hover:to-[#F5B04C] text-[#0A0A0C] py-3.5 px-6 rounded-xl font-semibold flex items-center justify-center space-x-2 shadow-[0_0_24px_rgba(245,176,76,0.28)] hover:shadow-[0_0_32px_rgba(245,176,76,0.45)] transition-all duration-300"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Status Message */}
            {status && (
              <div
                className={`mt-4 p-3 rounded-lg ${
                  status.includes("success")
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-red-500/10 text-red-400 border border-red-500/20"
                }`}
              >
                <p className="text-center text-sm">{status}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
