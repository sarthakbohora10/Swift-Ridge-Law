"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const areaOptions = [
  "Corporate Governance",
  "Mergers & Acquisitions",
  "Entity Structuring",
  "Tax-Aware Structuring",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    area: "Corporate Governance",
    message: "",
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("Message sent successfully!");

        setForm({
          name: "",
          email: "",
          phone: "",
          area: "Corporate Governance",
          message: "",
        });
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#081521] text-white py-24 md:py-32"
    >
      <div className="w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            <p className="text-[#C9A84C] uppercase tracking-[0.3em] text-sm">
              Private Consultation
            </p>

            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Are you in Trouble with Any Cases?<br />
              Contact Us !
            </h2>

            <div className="w-16 h-[2px] bg-[#C9A84C]" />

            <p className="text-white/65 leading-relaxed max-w-lg">
              Begin an engagement with Swift Ridge Law.
              Strategic counsel for sophisticated transactions,
              complex structures and high-value business matters.
            </p>

          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-[#0B1B2A]"
          >

            <div className="grid md:grid-cols-2 gap-x-10 gap-y-8 mb-10">

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                  Full Name
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Alexander Sterling"
                  className="w-full border-b border-gray-300 pb-3 outline-none focus:border-[#0B1B2A]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                  Email
                </label>

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="example@email.com"
                  className="w-full border-b border-gray-300 pb-3 outline-none focus:border-[#0B1B2A]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                  Phone
                </label>

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (000) 000-0000"
                  className="w-full border-b border-gray-300 pb-3 outline-none focus:border-[#0B1B2A]"
                />
              </div>

              {/* Dropdown */}
              <div className="relative">
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                  Area of Inquiry
                </label>

                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full border-b border-gray-300 pb-3 flex justify-between"
                >
                  <span>{form.area}</span>

                  {dropdownOpen ? <FiChevronUp /> : <FiChevronDown />}
                </button>

                {dropdownOpen && (
                  <ul className="absolute z-20 top-full left-0 mt-2 w-full bg-white shadow-xl rounded-xl border">
                    {areaOptions.map((opt) => (
                      <li
                        key={opt}
                        onClick={() => {
                          setForm({ ...form, area: opt });
                          setDropdownOpen(false);
                        }}
                        className="px-4 py-3 hover:bg-gray-50 cursor-pointer"
                      >
                        {opt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="mb-10">
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-3">
                Message
              </label>

              <textarea
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Provide a brief summary..."
                className="w-full border-b border-gray-300 pb-3 resize-none outline-none focus:border-[#0B1B2A]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#0B1B2A] hover:bg-[#13263b] text-white px-8 py-4 rounded-full tracking-[0.18em] text-xs font-semibold transition"
            >
              {loading ? "SENDING..." : "SUBMIT REQUEST"}
            </button>

            <p className="text-xs text-gray-400 mt-6 leading-relaxed max-w-md">
              Submitting this form does not establish an attorney-client relationship until formal engagement is confirmed.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
}