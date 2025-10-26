"use client";
import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${name}! Your message has been sent.`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white"
      />
      <textarea
        placeholder="Your Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white h-32"
      />
      <button
        type="submit"
        className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-xl text-white font-semibold"
      >
        Send Message
      </button>
    </form>
  );
}
