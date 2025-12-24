import axios from "axios";
import React, { useState } from "react";

function AddStd() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [sem, setSem] = useState("");
  const [branch, setBranch] = useState("");

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEnrollment("");
    setSem("");
    setBranch("");
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    // ✅ Basic validation
    if (!firstName || !lastName || !enrollment || !sem || !branch) {
      alert("Please fill all the details");
      return;
    }

    try {
      const data = { firstName, lastName, enrollment, sem, branch };
      await axios.post("/students/store", data);
      alert("New Student Added Successfully");
      resetForm();
    } catch (e) {
      console.log(e);
      alert("Something went wrong while adding the student.");
    }
  };


  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Add New Student</h2>
      <form onSubmit={submitHandler} style={styles.form}>
        <label>First Name</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={styles.input}
        />

        <label>Last Name</label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={styles.input}
        />

        <label>Enrollment No.</label>
        <input
          type="text"
          value={enrollment}
          onChange={(e) => setEnrollment(e.target.value)}
          style={styles.input}
        />

        <label>Semester</label>
        <input
          type="text"
          value={sem}
          onChange={(e) => setSem(e.target.value)}
          style={styles.input}
        />

        <label>Branch</label>
        <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            style={styles.input}
        >
          <option value="">-- Select Branch --</option>   {/* ✅ Default placeholder */}
          <option value="CE">CE</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
        </select>


        <button type="submit" style={styles.button}>Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: "400px", margin: "30px auto", padding: "20px", background: "#fff", boxShadow: "0 10px 15px rgba(0,0,0,0.1)", borderRadius: "8px" },
  heading: { textAlign: "center", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  button: { marginTop: "10px", padding: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }
};

export default AddStd;
