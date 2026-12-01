// COMPONENTS
import Circles from "../../components/Circles";
// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
// ICONS
import { BsArrowRight } from "react-icons/bs";
import { HiEnvelope, HiMapPin } from "react-icons/hi2";
import { RiLinkedinLine, RiWhatsappLine } from "react-icons/ri";
// EMAILJS
import emailjs from "@emailjs/browser";
import validator from "validator";
// TOAST
import { Toaster } from "react-hot-toast";
import { notifySuccess, notifyError } from "../../utils/utils";
// REACT
import { useState } from "react";
import { profile, socials } from "../../data/site";

// EmailJS public keys (safe to expose; they are meant for client-side use)
const EMAIL_PUBLIC_KEY = "ZlrD0g4QOHIgy6HWL";
const EMAIL_SERVICE_ID = "service_tvqjusj";
const EMAIL_TEMPLATE_ID = "template_4viftci";

const initialForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      notifyError("Please fill all the fields!");
      return;
    }
    if (!validator.isEmail(email)) {
      notifyError("Please enter a valid email address!");
      return;
    }
    setSending(true);
    try {
      await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        {
          to_name: profile.name,
          user_name: name,
          user_email: email,
          to_email: profile.email,
          subject,
          message,
        },
        { publicKey: EMAIL_PUBLIC_KEY }
      );
      notifySuccess("Message sent — I'll get back to you soon!");
      setForm(initialForm);
    } catch (err) {
      console.error("Error sending email:", err);
      notifyError("Couldn't send the message. Please email me directly.");
    } finally {
      setSending(false);
    }
  };

  const contactItems = [
    { icon: <HiEnvelope />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <RiLinkedinLine />, label: "LinkedIn", href: socials.linkedin },
    { icon: <RiWhatsappLine />, label: "WhatsApp", href: socials.whatsapp },
    { icon: <HiMapPin />, label: profile.location, href: null },
  ];

  return (
    <div className="bg-primary/30 xl:h-full">
      <Toaster
        position="top-center"
        toastOptions={{ style: { background: "#1f2036", color: "#fff" } }}
      />
      <Circles />
      <div className="page-section">
        <div className="container mx-auto flex flex-col xl:flex-row gap-10 xl:gap-x-16 items-center justify-center">
          {/* TEXT */}
          <div className="text-center xl:text-left xl:max-w-[380px]">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-4"
            >
              Let&apos;s <span className="text-accent">connect.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-6"
            >
              Hiring for a full stack role, or have a project in mind? Send a
              message and I&apos;ll reply as soon as I can.{" "}
              <span className="text-white/80">{profile.availability}.</span>
            </motion.p>
            <motion.ul
              variants={fadeIn("up", 0.35)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex flex-col gap-3 items-center xl:items-start"
            >
              {contactItems.map((c) => (
                <li key={c.label} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="w-9 h-9 rounded-full bg-white/10 text-accent flex items-center justify-center text-lg">
                    {c.icon}
                  </span>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors break-all"
                    >
                      {c.label}
                    </a>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* FORM */}
          <motion.form
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col w-full max-w-[620px] gap-4"
          >
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <input
                type="text"
                className="input"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={handleInput}
                placeholder="Name"
                aria-label="Name"
              />
              <input
                type="email"
                className="input"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={handleInput}
                placeholder="Email"
                aria-label="Email"
              />
            </div>
            <input
              type="text"
              className="input"
              name="subject"
              value={form.subject}
              onChange={handleInput}
              placeholder="Subject"
              aria-label="Subject"
            />
            <textarea
              name="message"
              placeholder="Message"
              aria-label="Message"
              value={form.message}
              onChange={handleInput}
              className="textarea"
            />
            <button
              type="submit"
              disabled={sending}
              className="btn relative flex items-center justify-center self-center xl:self-start border border-white/50 w-[170px] rounded-full px-8 overflow-hidden hover:border-accent transition-all duration-300 group disabled:opacity-60"
            >
              <span className="group-hover:-translate-y-[120%] group-hover:opacity-0 transition-all duration-500">
                {sending ? "Sending…" : "Let's talk"}
              </span>
              <BsArrowRight className="-translate-y-[120%] opacity-0 group-hover:flex group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]" />
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
