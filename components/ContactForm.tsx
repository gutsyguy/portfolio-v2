import React, { useState } from "react";

const ContactForm = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setStatus("sent");
    } catch (error) {
      console.error("Failed to send email", error);
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={sendEmail} className="w-[min(32rem,80vw)] text-left">
      <h2 className="display mb-6 text-2xl">Contact Me</h2>
      {[
        { label: "Name", value: name, onChange: setName, type: "text" },
        { label: "Email", value: email, onChange: setEmail, type: "email" },
        { label: "Subject", value: subject, onChange: setSubject, type: "text" },
      ].map(({ label, value, onChange, type }) => (
        <div key={label} className="mb-4">
          <label htmlFor={label} className="mb-1.5 block">
            {label}
          </label>
          <input
            id={label}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="field"
            required
          />
        </div>
      ))}
      <div className="mb-5">
        <label htmlFor="Message" className="mb-1.5 block">
          Message
        </label>
        <textarea
          id="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="field"
          required
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-accent py-3 font-semibold text-surface transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Submit"}
      </button>
      <p role="status" className="mt-3 min-h-6 text-center">
        {status === "sent" && "Message sent. Thank you!"}
        {status === "failed" && "Your message could not be sent. Please try again."}
      </p>
    </form>
  );
};

export default ContactForm;
