import React, { useState } from "react";

export default function ReportPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    disaster: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Report Submitted Successfully");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black text-white p-6">
      <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-red-500 mb-6 text-center">
          🚨 Report Disaster
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800"
            required
          />

          <select
            name="disaster"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800"
            required
          >
            <option value="">Select Disaster</option>
            <option>Flood</option>
            <option>Earthquake</option>
            <option>Fire</option>
            <option>Cyclone</option>
          </select>

          <textarea
            name="message"
            rows="5"
            placeholder="Describe situation"
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 p-3 rounded-lg font-bold"
          >
            Submit Report
          </button>

        </form>
      </div>
    </div>
  );
}