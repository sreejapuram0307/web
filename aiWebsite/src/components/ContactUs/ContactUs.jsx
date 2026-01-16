import React from "react";
import "./ContactUs.css";

import { BsWhatsapp } from "react-icons/bs";

// Import your images
import hodImg from "../../assets/contacts/hod.jpg";
import kousarImg from "../../assets/contacts/kousar.jpg";
import bhupeshImg from "../../assets/contacts/bhupesh.jpg";

function ContactUs() {
  const faculty = [
    {
      img: hodImg,
      name: "Dr. Sagar Yeruva",
      role: "Head of Department",
    },
    {
      img: kousarImg,
      name: "Dr. A. Kousar Nikhath",
      role: "Faculty Coordinator",
    },
    {
      img: bhupeshImg,
      name: "Mr. Bhupesh Deka",
      role: "Faculty Coordinator",
    },
  ];

  const students = [
    { name: "Shruthika", phone: "+91 95732 88738" },
    { name: "Neehar", phone: "+91 83280 89874" },
    { name: "Chaitanya", phone: "+91 93472 90006" },
    { name: "Bhanusree", phone: "+91 93813 31830" },
  ];

  return (
    <section className="contact-section max-w-7xl mx-auto px-4 md:px-8 py-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-12 text-center">
        Contact Us
      </h2>

      {/* ===== Faculty Cards ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {faculty.map((f) => (
          <div
            key={f.name}
            className="glass-panel p-6 rounded-2xl shadow-lg border border-white/5 flex flex-col items-center"
          >
            <img
              src={f.img}
              alt={f.name}
              className="w-32 h-32 rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-bold text-gray-100 mb-1 text-center">
              {f.name}
            </h3>
            <p className="text-gray-400 text-center">{f.role}</p>
          </div>
        ))}
      </div>

      {/* ===== Student Contacts ===== */}
      <div className="student-contact glass-panel p-6 rounded-2xl border border-white/5">
        <p className="text-gray-100 mb-4">
          📧 Email:{" "}
          <a
            href="mailto:krithomedhvnrvjiet@gmail.com"
            className="text-emerald-400 hover:underline"
          >
            krithomedhvnrvjiet@gmail.com
          </a>
        </p>

        {students.map((s) => (
          <p key={s.name} className="text-gray-100 flex items-center gap-2 mb-2">
            <span>
              <strong>{s.name}</strong> —{" "}
              <a
                href={`tel:${s.phone.replace(/\s+/g, "")}`}
                className="text-emerald-400 hover:underline"
              >
                {s.phone}
              </a>
            </span>
            {/* WhatsApp icon */}
            <a
              href={`https://wa.me/${s.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="text-green-500 hover:text-green-400 transition-colors"
            >
              <BsWhatsapp />
            </a>
          </p>
        ))}
      </div>
    </section>
  );
}

export default ContactUs;
