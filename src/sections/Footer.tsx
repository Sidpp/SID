import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Github, Twitter } from "lucide-react";
import emailjs from "@emailjs/browser";
import { footerConfig, navigationConfig } from "@/config";

gsap.registerPlugin(ScrollTrigger);

const EMAILJS_SERVICE_ID = "service_ixfsv5v";
const EMAILJS_TEMPLATE_ID = "template_991mb9a";
const EMAILJS_PUBLIC_KEY = "zIWMDYStrdg4asZnN";

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { scale: 0.9, opacity: 0.8 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            end: "top 50%",
            scrub: true,
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { email },
        EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setEmail("");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className={`relative py-20 lg:py-32 transition-colors duration-500 ${
        isEmailFocused ? "bg-brand-text" : "bg-brand-linen"
      }`}
    >
      {/* Background Watermark */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -bottom-20 -right-10 font-oswald font-extralight text-[20vw] leading-none select-none transition-colors duration-500 ${
            isEmailFocused ? "text-brand-dark-gray/10" : "text-brand-border"
          }`}
        >
          {footerConfig.brandWatermark}
        </div>
      </div>

      <div
        ref={contentRef}
        className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Newsletter - 4 columns */}
          <div className="lg:col-span-4">
            <h3
              className={`font-oswald font-light text-2xl lg:text-3xl mb-4 transition-colors duration-500 ${
                isEmailFocused ? "text-brand-linen" : "text-brand-text"
              }`}
            >
              {footerConfig.newsletterTitle}
            </h3>
            <p
              className={`font-roboto text-sm mb-6 transition-colors duration-500 ${
                isEmailFocused
                  ? "text-brand-light-gray"
                  : "text-brand-dark-gray"
              }`}
            >
              {footerConfig.newsletterDescription}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsEmailFocused(true)}
                onBlur={() => setIsEmailFocused(false)}
                placeholder={footerConfig.emailPlaceholder}
                required
                disabled={status === "sending"}
                className={`w-full px-0 py-3 bg-transparent border-b text-sm focus:outline-none transition-colors duration-500 disabled:opacity-50 ${
                  isEmailFocused
                    ? "border-brand-light-gray text-brand-linen placeholder:text-brand-dark-gray"
                    : "border-brand-border text-brand-text placeholder:text-brand-light-gray focus:border-brand-text"
                }`}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className={`px-6 py-3 font-roboto text-sm uppercase tracking-wider transition-colors duration-300 cursor-hover disabled:opacity-50 ${
                  isEmailFocused
                    ? "bg-brand-linen text-brand-text hover:bg-brand-border"
                    : "bg-brand-text text-brand-linen hover:bg-brand-dark-gray"
                }`}
              >
                {status === "sending"
                  ? "Sending..."
                  : footerConfig.subscribeText}
              </button>

              {/* Feedback messages */}
              {status === "success" && (
                <p
                  className={`font-roboto text-xs ${isEmailFocused ? "text-green-400" : "text-green-600"}`}
                >
                  ✓ Got it! I'll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p
                  className={`font-roboto text-xs ${isEmailFocused ? "text-red-400" : "text-red-500"}`}
                >
                  ✗ Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>

          {/* Skills - 2 columns — not clickable */}
          <div className="lg:col-span-2">
            <h4
              className={`font-oswald text-xs uppercase tracking-widest mb-4 transition-colors duration-500 ${
                isEmailFocused
                  ? "text-brand-light-gray"
                  : "text-brand-dark-gray"
              }`}
            >
              {footerConfig.categoriesLabel}
            </h4>
            <ul className="space-y-2">
              {footerConfig.categories.map((item) => (
                <li key={item}>
                  <span
                    className={`font-roboto text-sm ${
                      isEmailFocused
                        ? "text-brand-linen/60"
                        : "text-brand-dark-gray"
                    }`}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages - 2 columns — smooth scroll */}
          <div className="lg:col-span-2">
            <h4
              className={`font-oswald text-xs uppercase tracking-widest mb-4 transition-colors duration-500 ${
                isEmailFocused
                  ? "text-brand-light-gray"
                  : "text-brand-dark-gray"
              }`}
            >
              {footerConfig.pagesLabel}
            </h4>
            <ul className="space-y-2">
              {navigationConfig.links.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`font-roboto text-sm transition-colors duration-300 cursor-hover ${
                      isEmailFocused
                        ? "text-brand-linen hover:text-brand-light-gray"
                        : "text-brand-text hover:text-brand-dark-gray"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact - 2 columns */}
          <div className="lg:col-span-2">
            <h4
              className={`font-oswald text-xs uppercase tracking-widest mb-4 transition-colors duration-500 ${
                isEmailFocused
                  ? "text-brand-light-gray"
                  : "text-brand-dark-gray"
              }`}
            >
              {footerConfig.legalLabel}
            </h4>
            <ul className="space-y-2">
              {footerConfig.legalLinks.map((item) => (
                <li key={item}>
                  <span
                    className={`font-roboto text-sm ${
                      isEmailFocused
                        ? "text-brand-linen/70"
                        : "text-brand-dark-gray"
                    }`}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Top - 2 columns */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h4
                className={`font-oswald text-xs uppercase tracking-widest mb-4 transition-colors duration-500 ${
                  isEmailFocused
                    ? "text-brand-light-gray"
                    : "text-brand-dark-gray"
                }`}
              >
                {footerConfig.socialLabel}
              </h4>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Sidpp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-300 cursor-hover ${
                    isEmailFocused
                      ? "text-brand-linen hover:text-brand-light-gray"
                      : "text-brand-text hover:text-brand-dark-gray"
                  }`}
                  aria-label="Github"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://x.com/SIDDHARTHP83709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors duration-300 cursor-hover ${
                    isEmailFocused
                      ? "text-brand-linen hover:text-brand-light-gray"
                      : "text-brand-text hover:text-brand-dark-gray"
                  }`}
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className={`mt-8 lg:mt-0 inline-flex items-center gap-2 font-roboto text-xs uppercase tracking-wider transition-colors duration-300 cursor-hover group ${
                isEmailFocused
                  ? "text-brand-linen hover:text-brand-light-gray"
                  : "text-brand-text hover:text-brand-dark-gray"
              }`}
            >
              {footerConfig.backToTopText}
              <ArrowUp
                size={14}
                className="transform transition-transform duration-300 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`mt-16 pt-8 border-t transition-colors duration-500 ${
            isEmailFocused ? "border-brand-dark-gray" : "border-brand-border"
          }`}
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p
              className={`font-roboto text-xs transition-colors duration-500 ${
                isEmailFocused
                  ? "text-brand-dark-gray"
                  : "text-brand-light-gray"
              }`}
            >
              {footerConfig.copyright}
            </p>
            <p
              className={`font-roboto text-xs transition-colors duration-500 ${
                isEmailFocused
                  ? "text-brand-dark-gray"
                  : "text-brand-light-gray"
              }`}
            >
              {footerConfig.credit}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
