import { useState } from "react";
import axios from "axios";

const RegisterPatient = () => {
  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    medicalHistory: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("/api/patients", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(`Patient Registered: ${res.data.fullName}`);
      setForm({
        fullName: "",
        age: "",
        gender: "",
        phone: "",
        email: "",
        address: "",
        medicalHistory: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-teal-500 to-blue-600 p-6 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-lg p-8 rounded-3xl w-full max-w-lg text-white shadow-2xl space-y-4"
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          Register Patient
        </h2>

        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          required
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
        <input
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
        <textarea
          name="medicalHistory"
          value={form.medicalHistory}
          onChange={handleChange}
          placeholder="Medical History"
          className="w-full p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-teal-300"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-xl font-semibold bg-teal-500 hover:bg-teal-600 transition-all duration-300 shadow-lg"
        >
          Register Patient
        </button>
      </form>
    </div>
  );
};

export default RegisterPatient;