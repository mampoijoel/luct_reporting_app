// import React, { useState } from "react";
// import { Link } from "react-router-dom";


// function Login() {
//   const [form, setForm] = useState({ email: "", password: "", role: "student" });
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:5000/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       const data = await res.json();
//       setMessage(data.message || "");

//       if (data.user) {
//         if (data.user.role === "student") window.location.href = "/student-dashboard";
//         if (data.user.role === "lecturer") window.location.href = "/lecturer-dashboard";
//         if (data.user.role === "prl") window.location.href = "/prl-dashboard";
//         if (data.user.role === "pl") window.location.href = "/pl-dashboard";
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Server error");
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card shadow p-4 w-100" style={{ maxWidth: "400px" }}>
//         <h3 className="text-center mb-4">Login</h3>
//         {message && <div className="alert alert-info">{message}</div>}
//         <form onSubmit={handleSubmit}>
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
//           <button type="submit" className="btn btn-primary w-100">
//             Login
//           </button>
//         </form>
//         <p className="text-center mt-3">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // Limkokwing logo
import { useNavigate } from "react-router-dom";


function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage(data.message || "");

    if (data.user) {
  const { id, role } = data.user;

  if (role === "student") {
    localStorage.setItem("studentId", id);
    navigate("/student-dashboard");
  }
  if (role === "lecturer") {
    localStorage.setItem("lecturerId", id);
    navigate("/lecturer-dashboard");
  }
  if (role === "prl") {
    localStorage.setItem("prlId", id);
    navigate("/prl-dashboard");
  }
  if (role === "pl") {
    localStorage.setItem("plId", id);
    navigate("/pl-dashboard");
  }
}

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
        <h3 style={styles.title}>Login</h3>
        {message && <div style={styles.alert}>{message}</div>}
        <form onSubmit={handleSubmit}>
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
            Login
          </button>
        </form>
        <p style={styles.registerText}>
          Don't have an account? <Link to="/register" style={styles.link}>Register</Link>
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

export default Login;
