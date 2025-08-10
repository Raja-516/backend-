import React, { useState, useEffect } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    city: "",
  });
  const [employees, setEmployees] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:5002/employee/details");
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5002/employee/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save employee");

      await res.json();
      alert("Employee added successfully!");
      setFormData({ name: "", email: "", password: "", city: "" });
      fetchEmployees();
    } catch (error) {
      console.error(error);
      alert("Error adding employee");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Employee Manager</h1>

      {/* Employee Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Add Employee
        </button>
      </form>

      {/* Employee List */}
      <h2 style={{ marginBottom: "10px" }}>Employee List</h2>
      {employees.length === 0 ? (
        <p style={{ textAlign: "center", color: "gray" }}>No employees found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {employees.map((emp) => (
            <li
              key={emp._id}
              style={{
                background: "#f9f9f9",
                marginBottom: "10px",
                padding: "12px 15px",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                transition: "transform 0.2s, box-shadow 0.2s",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                e.currentTarget.style.boxShadow =
                  "0 4px 10px rgba(0,0,0,0.15)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 2px 5px rgba(0,0,0,0.1)";
              }}
            >
              <div>
                <strong style={{ fontSize: "16px", color: "#333" }}>
                  {emp.name}
                </strong>
                <div style={{ fontSize: "14px", color: "#555" }}>
                  {emp.email}
                </div>
              </div>
              <span
                style={{
                  fontSize: "14px",
                  background: "#007bff",
                  color: "white",
                  padding: "4px 8px",
                  borderRadius: "5px",
                }}
              >
                {emp.city}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
