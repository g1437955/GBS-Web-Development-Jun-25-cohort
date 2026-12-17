// CONTACT: front-end validation for the enquiry form (no server submission).
export function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const fields = ["name", "email", "subject", "message"];
  const feedback = document.getElementById("form-feedback");
  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    fields.forEach(id => {
      const field = document.getElementById(id);
      const error = document.getElementById(id + "-error");
      let message = "";
      if (!field.value.trim()) message = "This field is required.";
      else if (id === "name" && field.value.trim().length < 2) message = "Please enter at least 2 characters.";
      else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) message = "Please enter a valid email address.";
      else if (id === "message" && field.value.trim().length < 10) message = "Please enter at least 10 characters.";
      error.textContent = message; field.setAttribute("aria-invalid", String(Boolean(message)));
      if (message) valid = false;
    });
    if (valid) {
      feedback.textContent = "Thank you! Your form has passed validation. This demonstration does not send or store the enquiry.";
      form.reset(); fields.forEach(id => document.getElementById(id).removeAttribute("aria-invalid"));
    } else feedback.textContent = "Please correct the highlighted fields and try again.";
  });
  fields.forEach(id => document.getElementById(id).addEventListener("input", () => {
    document.getElementById(id + "-error").textContent = "";
    document.getElementById(id).removeAttribute("aria-invalid");
  }));
}
