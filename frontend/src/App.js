// // src/App.js
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./components/Login";
// import Register from "./components/Register";


// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// src/App.js
// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import StudentDashboard from "./components/StudentDashboard";
import LecturerDashboard from "./components/LecturerDashboard";
import PRLDashboard from "./components/PRLDashboard";
import PLDashboard from "./components/PLDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {<Route path="/student-dashboard" element={<StudentDashboard />} /> }
        <Route path="/lecturer-dashboard" element={<LecturerDashboard />} />
        { <Route path="/prl-dashboard" element={<PRLDashboard />} />}
        <Route path="/pl-dashboard" element={<PLDashboard />} /> 
      </Routes>
    </Router>
  );
}

export default App;
