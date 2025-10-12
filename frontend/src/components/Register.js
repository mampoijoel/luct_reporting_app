// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// function Register() {
//   const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:5000/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       const data = await res.json();
//       setMessage(data.message);
//     } catch (err) {
//       console.error(err);
//       setMessage("Server error");
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card shadow p-4 w-100" style={{ maxWidth: "400px" }}>
//         <h3 className="text-center mb-4">Register</h3>
//         {message && <div className="alert alert-info">{message}</div>}
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <input
//               name="name"
//               placeholder="Name"
//               className="form-control"
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <input
//               name="email"
//               type="email"
//               placeholder="Email"
//               className="form-control"
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <input
//               name="password"
//               type="password"
//               placeholder="Password"
//               className="form-control"
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <select
//               name="role"
//               value={form.role}
//               className="form-select"
//               onChange={handleChange}
//             >
//               <option value="student">Student</option>
//               <option value="lecturer">Lecturer</option>
//               <option value="prl">Principal Lecturer</option>
//               <option value="pl">Program Leader</option>
//             </select>
//           </div>
//           <button type="submit" className="btn btn-success w-100">
//             Register
//           </button>
//         </form>
//         <p className="text-center mt-3">
//           Already have an account? <Link to="/">Login</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;


import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // Limkokwing logo

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logoContainer}>
          <img src={logo} alt="Limkokwing Logo" style={styles.logo} />
        </div>
        <h3 style={styles.title}>Register</h3>
        {message && <div style={styles.alert}>{message}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <input
              name="name"
              placeholder="Name"
              style={styles.input}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <input
              name="email"
              type="email"
              placeholder="Email"
              style={styles.input}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <input
              name="password"
              type="password"
              placeholder="Password"
              style={styles.input}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <select
              name="role"
              value={form.role}
              style={styles.select}
              onChange={handleChange}
            >
              <option value="student">Student</option>
              <option value="lecturer">Lecturer</option>
              <option value="prl">Principal Lecturer</option>
              <option value="pl">Program Leader</option>
            </select>
          </div>
          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>
        <p style={styles.registerText}>
          Already have an account? <Link to="/" style={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#000", // Limkokwing black
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    padding: "40px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  },
  logoContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  logo: {
    width: "80px",
    height: "80px",
    objectFit: "contain",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#000", // Black
    fontWeight: "700",
  },
  alert: {
    marginBottom: "15px",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#f0f0f0",
    color: "#333",
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: "15px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.3s",
  },
  select: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
    backgroundColor: "#fff",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#000", // Black button
    color: "#fff", // White text
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  registerText: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
    color: "#333",
  },
  link: {
    color: "#000", // Black link
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Register;
