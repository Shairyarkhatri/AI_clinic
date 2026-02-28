import { useEffect, useState } from "react";
import axios from "axios";

const PatientList = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/patients", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPatients(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPatients();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-teal-500 to-blue-600 p-6 text-white">
      <h2 className="text-3xl font-bold mb-6">Patient List</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {patients.map((p) => (
          <div key={p._id} className="bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold">{p.fullName}</h3>
            <p>Age: {p.age}</p>
            <p>Gender: {p.gender}</p>
            <p>Email: {p.email}</p>
            <p>Phone: {p.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientList;