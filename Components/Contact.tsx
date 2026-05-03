"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import toast from "react-hot-toast";

const areaOptions = [
  "Corporate Governance",
  "Mergers & Acquisitions",
  "Entity Structuring",
  "Tax-Aware Structuring",
];

type ContactForm = {
  name: string;
  email: string;
  phone: string;
  area: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  phone: "",
  area: "Corporate Governance",
  message: "",
};

const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "counsel@swiftridge.law";

function buildMailto(form: ContactForm) {
  const subject = `Website inquiry - ${form.area}`;
  const body = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone || "Not provided"}`,
    `Area: ${form.area}`,
    "",
    form.message,
  ].join("\n");

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function submitContact(form: ContactForm) {
  if (!contactEndpoint) {
    window.location.href = buildMailto(form);
    return "mailto";
  }

  const response = await fetch(contactEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  if (!response.ok) {
    throw new Error("Contact endpoint failed");
  }

  return "endpoint";
}

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading(contactEndpoint ? "Sending message..." : "Opening email draft...");

    try {
      const target = await submitContact(form);
      toast.success(target === "mailto" ? "Email draft opened." : "Message sent successfully!", { id: toastId });
      setForm(initialForm);
    } catch {
      toast.error("Failed to send message.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-white py-24 md:py-32 text-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <div className="space-y-8">
            <p className="text-[#B8963E] uppercase tracking-[0.3em] text-sm font-medium">
              Private Consultation
            </p>

            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-[#1A1A1A]">
              Ready to Resolve
              <br />
              Your Legal Matter?
            </h2>

            <div className="w-16 h-0.5 bg-[#B8963E]" />

            <p className="text-[#6B6561] leading-relaxed max-w-lg">
              Begin an engagement with Swift Ridge Law.
              Strategic counsel for sophisticated transactions,
              complex structures and high-value business matters.
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#F8F7F3] rounded-3xl p-8 md:p-12 border border-[#E6E4DE] shadow-sm"
          >

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-8 mb-10">

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#6B6561] mb-3">
                  Full Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-[#C8C6C0] pb-3 outline-none bg-transparent text-[#1A1A1A] focus:border-[#0B2545] transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#6B6561] mb-3">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-[#C8C6C0] pb-3 outline-none bg-transparent text-[#1A1A1A] focus:border-[#0B2545] transition"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#6B6561] mb-3">
                  Phone
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border-b border-[#C8C6C0] pb-3 outline-none bg-transparent text-[#1A1A1A] focus:border-[#0B2545] transition"
                />
              </div>

              <div className="relative">
                <label className="block text-[10px] uppercase tracking-widest text-[#6B6561] mb-3">
                  Area of Inquiry
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full border-b border-[#C8C6C0] pb-3 flex justify-between items-center bg-transparent text-[#1A1A1A] text-left"
                >
                  <span>{form.area}</span>
                  {dropdownOpen ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                {dropdownOpen && (
                  <ul className="absolute z-20 top-full left-0 mt-2 w-full bg-white shadow-lg rounded-xl border border-[#E6E4DE]">
                    {areaOptions.map((opt) => (
                      <li
                        key={opt}
                        onClick={() => { setForm({ ...form, area: opt }); setDropdownOpen(false); }}
                        className="px-4 py-3 hover:bg-[#F8F7F3] cursor-pointer text-sm text-[#1A1A1A]"
                      >
                        {opt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

            </div>

            <div className="mb-10">
              <label className="block text-[10px] uppercase tracking-widest text-[#6B6561] mb-3">
                Message
              </label>
              <textarea
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full border-b border-[#C8C6C0] pb-3 resize-none outline-none bg-transparent text-[#1A1A1A] focus:border-[#0B2545] transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#B8963E] hover:bg-[#a07e32] text-white px-8 py-4 rounded-full tracking-[0.18em] text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "SENDING..." : "SUBMIT REQUEST"}
            </button>

            <p className="text-xs text-[#6B6561]/70 mt-6 leading-relaxed max-w-md">
              Submitting this form does not establish an attorney-client relationship until formal engagement is confirmed.
            </p>

          </form>

        </div>
      </div>
    </section>
  );
}
