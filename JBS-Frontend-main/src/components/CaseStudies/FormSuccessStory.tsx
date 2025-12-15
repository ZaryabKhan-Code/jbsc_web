import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaGlobe,
  FaBuilding,
  FaBriefcase,
  FaPhone
} from "react-icons/fa";

const LeadForm = ({ pdfUrl }: { pdfUrl: string }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [company, setCompany] = useState("");
  const [designation, setDesignation] = useState("");

  const [statusMessage, setStatusMessage] = useState("");
const [statusType, setStatusType] = useState<"success" | "error" | "">("");


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    try {
      const response = await fetch("https://api.jbsconsulting.co/lead_form/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": "Xc12IsT9hevD8Pqq4kQbFiWMcOX9QMDHdKbb6DKRzWw",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          message: `Country: ${country}`,
          service: "",
          address: "",
          status: 1,
          comments: `Company: ${company}`,
        }),
      });
  
      if (response.ok) {
        setStatusMessage("Form submitted successfully! You'll be redirected shortly to access the full Success Story.");
        setStatusType("success");
        setName("");
        setEmail("");
        setPhone("");
        setCountry("");
        setCompany("");
        setTimeout(() => {
          window.open(pdfUrl, "_blank");
        }, 3000);
      } else {
        const errorData = await response.json();
        console.error("API Error:", errorData);
        //alert("Failed to submit the form.");
        setStatusMessage("Failed to submit the form.");
        setStatusType("error");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      // alert("An error occurred. Please try again later.");
      setStatusMessage("An error occurred. Please try again later.");
      setStatusType("error");
    }
  };
  

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="relative flex items-center">
        <FaUser className="absolute left-3 top-[14px] text-teal-700" />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 pl-10 border border-gray-300 rounded-lg focus:outline-teal-500 w-full"
          required
        />
      </div>

      <div className="relative flex items-center">
        <FaEnvelope className="absolute left-3 top-[14px] text-teal-700" />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 pl-10 border border-gray-300 rounded-lg focus:outline-teal-500 w-full"
          required
        />
      </div>

      <div className="relative flex items-center">
        <FaPhone className="absolute left-3 top-[14px] text-teal-700" />
        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="p-3 pl-10 border border-gray-300 rounded-lg focus:outline-teal-500 w-full"
          required
        />
      </div>

      <div className="relative flex items-center">
        <FaGlobe className="absolute left-3 top-[14px] text-teal-700" />
        <input
          type="text"
          placeholder="Country Name"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="p-3 pl-10 border border-gray-300 rounded-lg focus:outline-teal-500 w-full"
        />
      </div>

      <div className="relative flex items-center">
        <FaBuilding className="absolute left-3 top-[14px] text-teal-700" />
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="p-3 pl-10 border border-gray-300 rounded-lg focus:outline-teal-500 w-full"
        />
      </div>

      <div className="relative flex items-center">
        <FaBriefcase className="absolute left-3 top-[14px] text-teal-700" />
        <input
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          className="p-3 pl-10 border border-gray-300 rounded-lg focus:outline-teal-500 w-full"
        />
      </div>

      <button
        type="submit"
        className="bg-gradient-to-b from-[#1da692] to-[#4355a1] text-white p-3 rounded-lg hover:bg-teal-700"
      >
        Submit
      </button>
      <div
  className={`statusMessage text-sm mt-2 ${
    statusType === "success" ? "text-green-600" : statusType === "error" ? "text-red-600" : ""
  }`}
>
  {statusMessage}
</div>

    </form>
    
  );
};

export default LeadForm;
