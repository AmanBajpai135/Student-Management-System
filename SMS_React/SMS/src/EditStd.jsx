import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditStd() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [sem, setSem] = useState("");
  const [branch, setBranch] = useState("CE");
  const [loading, setLoading] = useState(true);

  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch single student details
  const fetchOneDetails = async () => {
    try {
      const response = await axios.get(`/students/single/${id}`);
      const student = response.data.result;

      setFirstName(student.firstName);
      setLastName(student.lastName);
      setEnrollment(student.enrollment);
      setSem(student.sem);
      setBranch(student.branch);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOneDetails();
  }, [id]);

  // Submit updated data
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const data = { firstName, lastName, enrollment, sem, branch };
      await axios.put(`/students/update/${id}`, data);
      alert("Record Updated Successfully");
      navigate("/allstudents");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <div>Loading student details...</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Edit Student</h2>
      <form onSubmit={submitHandler} style={styles.form}>
        <label>First Name</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={styles.input}
          required
        />

        <label>Last Name</label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={styles.input}
          required
        />

        <label>Enrollment No.</label>
        <input
          type="text"
          value={enrollment}
          onChange={(e) => setEnrollment(e.target.value)}
          style={styles.input}
          required
        />

        <label>Semester</label>
        <input
          type="text"
          value={sem}
          onChange={(e) => setSem(e.target.value)}
          style={styles.input}
          required
        />

        <label>Branch</label>
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          style={styles.input}
          required
        >
          <option value="CE">CE</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
        </select>

        <button type="submit" style={styles.button}>
          Update
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "30px auto",
    padding: "20px",
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    borderRadius: "8px",
  },
  heading: { textAlign: "center", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  button: {
    marginTop: "10px",
    padding: "10px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default EditStd;
