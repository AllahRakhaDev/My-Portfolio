// COMPONENTS
import Circles from "../../components/Circles";
import Bulb from "../../components/Bulb";
// MOTION
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
// ICONS
import { BsArrowRight } from "react-icons/bs";
import { HiEnvelope, HiMapPin } from "react-icons/hi2";
import { RiLinkedinLine, RiWhatsappLine } from "react-icons/ri";
import validator from "validator";
// TOAST
import { Toaster } from "react-hot-toast";
import { notifySuccess, notifyError } from "../../utils/utils";
// REACT
import { useState } from "react";
import { profile, socials } from "../../data/site";

// `website` is a honeypot: hidden from people, filled in by spam bots
const initialForm = { name: "", email: "", subject: "", message: "", website: "" };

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't send the message.");
      notifySuccess("Message sent — I'll get back to you soon!");
      setForm(initialForm);
    } catch (err) {
      console.error("Error sending message:", err);
      notifyError(
        err.message && err.message !== "Failed to fetch"
          ? err.message
          : "Couldn't send the message. Please email me directly."
      );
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
    <div className="bg-primary/30 xl:h-full relative overflow-hidden">
      <Toaster
        position="top-center"
        toastOptions={{ style: { background: "#1f2036", color: "#fff" } }}
      />
      <Circles />
      <Bulb />
      <div className="page-section">
        <div className="container mx-auto flex flex-col xl:flex-row gap-7 xl:gap-x-16 items-center justify-center">
          {/* TEXT */}
          <div className="text-center xl:text-left xl:max-w-[380px]">
            <motion.h2
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="h2 mb-3 xl:mb-4"
            >
              Let&apos;s <span className="text-accent">connect.</span>
            </motion.h2>
            <motion.p
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="mb-5 xl:mb-6"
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
              className="flex flex-wrap justify-center gap-2 xl:flex-col xl:items-start xl:gap-3"
            >
              {/* Compact chips on small screens, a plain vertical list on desktop */}
              {contactItems.map((c) => {
                const inner = (
                  <>
                    <span className="w-7 h-7 xl:w-9 xl:h-9 rounded-full bg-white/10 text-accent flex items-center justify-center text-sm xl:text-lg shrink-0">
                      {c.icon}
                    </span>
                    <span className="break-all">{c.label}</span>
                  </>
                );
                const chip =
                  "flex items-center gap-2 xl:gap-3 text-sm text-white/80 rounded-full bg-white/5 border border-white/10 pl-1 pr-3.5 py-1 xl:bg-transparent xl:border-0 xl:p-0";
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("mailto") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className={`${chip} hover:text-accent hover:border-accent/40 transition-colors`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className={chip}>{inner}</span>
                    )}
                  </li>
                );
              })}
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
            className="relative flex flex-col w-full max-w-[620px] gap-4"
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
            {/* Honeypot: off-screen and skipped by keyboard/screen readers */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleInput}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px opacity-0"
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
