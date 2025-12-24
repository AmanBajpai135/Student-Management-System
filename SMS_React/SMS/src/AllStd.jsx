import axios from "axios";
import React, { useEffect, useState } from "react";

function AllStd() {
  const [result, setResult] = useState([]);

  const fetchAllStd = async () => {
    try {
      const response = await axios.get("/students/all");
      setResult(response.data.result);
    } catch (e) {
      console.log(e);
    }
  };

  const deleteRecord = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) return;   // ❌ cancel if user clicks "No"

    try {
      await axios.delete(`/students/delete/${id}`);
      fetchAllStd(); // refresh table
      alert("Student deleted successfully ✅");
    } catch (e) {
      console.log(e);
      alert("❌ Failed to delete student");
    }
  };


  useEffect(() => {
    fetchAllStd();
  }, []);

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>All Students</h2>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "left", padding:"10px" }}>ID</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "left", padding:"10px" }}>First Name</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "left", padding:"10px" }}>Last Name</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "left", padding:"10px" }}>Enrollment No.</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "left", padding:"10px" }}>Semester</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "left", padding:"10px" }}>Branch</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "center", }}>Edit</th>
              <th style={{ backgroundColor: "black", color: "white", textAlign: "center", }}>Delete</th>
            </tr>
          </thead>
          <tbody>
            {result.map((row) => (
              <tr key={row._id} style={{fontFamily: "Georgia, serif"}}>
                <td style={{textAlign: "left", paddingLeft: "20px", paddingBottom: "5px", paddingTop: "10px"}}>{row._id}</td>
                <td style={{textAlign: "left", paddingLeft: "20px",}}>{row.firstName}</td>
                <td style={{textAlign: "left", paddingLeft: "20px"}}>{row.lastName}</td>
                <td style={{textAlign: "left", paddingLeft: "20px"}}>{row.enrollment}</td>
                <td style={{textAlign: "left", paddingLeft: "20px"}}>{row.sem}</td>
                <td style={{textAlign: "left", paddingLeft: "20px"}}>{row.branch}</td>
                <td>
                  <a href={`/editstudent/${row._id}`} style={styles.editBtn}>
                    Edit
                  </a>
                </td>
                <td>
                  <button
                    onClick={() => deleteRecord(row._id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },
  tableContainer: {
    overflowX: "auto",
    boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
    borderRadius: "12px",
    background: "#fff",
    padding: "0px"
  },
  table: {
    borderCollapse: "collapse",
    width: "1200px",
    borderRadius: "12px",
    overflow: "hidden",
    margin: "0 auto", // centers the table
    textAlign: "center", // centers content inside cells
  },

  editBtn: {
    color: "#007bff",
    textDecoration: "none"
  },
  deleteBtn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

export default AllStd;
