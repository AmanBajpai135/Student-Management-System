import axios from "axios";
import React, { useEffect, useState } from "react";

function Home() {
  const [stats, setStats] = useState({ total: 0, ce: 0, cse: 0, it: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("/students/stats");
        setStats(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Dashboard</h2>
      <div style={styles.cards}>
        <div style={styles.card}>
          <h3 style={{color: "#064d6d"}}>Total Students</h3>
          <p><b>{stats.total}</b></p>
        </div>
        <div style={styles.card}>
          <h3 style={{color: "#064d6d"}}>CE</h3>
          <p><b>{stats.ce}</b></p>
        </div>
        <div style={styles.card}>
          <h3 style={{color: "#064d6d"}}>CSE</h3>
          <p><b>{stats.cse}</b></p>
        </div>
        <div style={styles.card}>
          <h3 style={{color: "#064d6d"}}>IT</h3>
          <p><b>{stats.it}</b></p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
  },
  heading: {
    marginBottom: "30px",
  },
  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
    width: "180px",
  },
};

export default Home;
