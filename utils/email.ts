
/**
 * EmailJS Utility
 * Copy this file to your other projects (Electrical/Furniture sites)
 * 
 * 1. Add <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script> to index.html
 * 2. Update the IDs below with your specific project credentials
 */

export const EMAIL_CONFIG = {
  SERVICE_ID: "service_z73ndie",
  TEMPLATE_ID: "template_a55egaj",
  PUBLIC_KEY: "s1FIDDWA7YAdwOO6Y",
};

export const initEmailJS = () => {
  if (window.emailjs) {
    window.emailjs.init(EMAIL_CONFIG.PUBLIC_KEY);
  }
};

export const sendEmail = async (formElement: HTMLFormElement) => {
  if (!window.emailjs) throw new Error("EmailJS not loaded");
  
  return window.emailjs.sendForm(
    EMAIL_CONFIG.SERVICE_ID,
    EMAIL_CONFIG.TEMPLATE_ID,
    formElement,
    EMAIL_CONFIG.PUBLIC_KEY
  );
};
