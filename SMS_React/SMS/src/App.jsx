import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import AllStd from "./AllStd";
import AddStd from "./AddStd";
import EditStd from "./EditStd";
import Home from "./home";   // ✅ Home
import "./App.css";
import logo from "./Assets/logo.png";

function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
      {/* ✅ Header with logo + navigation */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <img src={logo} alt="Logo" style={styles.logo} />
          {/* <h1 style={{ marginLeft: "10px" }}>Student Management System</h1> */}
        </div>

        <nav style={styles.nav}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/addstudent" style={styles.navLink}>Add Student</Link>
          <Link to="/allstudents" style={styles.navLink}>All Students</Link>
        </nav>
      </div>

      {/* ✅ Main Content */}
      <div style={styles.content}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addstudent" element={<AddStd />} />
          <Route path="/allstudents" element={<AllStd />} />
          <Route path="/editstudent/:id" element={<EditStd />} />
        </Routes>
      </div>

      {/* ✅ Footer */}
      <div style={styles.footer}>
        <h3>SMS &copy; 2025. All Rights Reserved</h3>
      </div>
    </div>
  );
}

const styles = {
  header: {
    maxHeight: "100px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#064d6d",
    borderBottom: "1px solid #ddd",
    color: "white",
    position: "relative",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    height: "130px",
    width: "250px",
    objectFit: "contain",
  },
  nav: {
    paddingTop: "30px",
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "50px",
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    padding: "20px",
    background: "wheat",
  },
  footer: {
    textAlign: "center",
    padding: "15px",
    background: "#064d6d",
    borderTop: "1px solid #ddd",
    marginTop: "auto",
    color: "white",
  },
};

export default App;
