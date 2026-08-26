import { useState } from "react";
import "./App.css";
import TeacherDashboard from "./TeacherDashboard";
import ManagerDashboard from "./ManagerDashboard";

function App() {
  const [page, setPage] = useState("home");

  if (page === "teacher") {
    return (
      <TeacherDashboard
        onBack={() => setPage("home")}
      />
    );
  }

  if (page === "manager") {
    return (
      <ManagerDashboard
        onBack={() => setPage("home")}
      />
    );
  }

  return (
    <div className="app">
      <div className="hero">

        <div className="logo">✦</div>

        <h1>EduLead AI</h1>

        <p className="tagline">
          AI-Powered Teaching, Management & Leadership Assistant
        </p>

        <p className="intro">
          Empowering teachers and school managers to work more
          effectively with Artificial Intelligence.
        </p>

        <h2>How would you like to continue?</h2>

        <div className="role-container">

          <div className="role-card teacher">

            <div className="icon">👩‍🏫</div>

            <h3>Teacher</h3>

            <p>
              Create lesson plans, interactive teaching games
              and assessment questions with AI.
            </p>

            <button onClick={() => setPage("teacher")}>
              Enter Teacher Portal →
            </button>

          </div>


          <div className="role-card manager">

            <div className="icon">🏫</div>

            <h3>School Manager</h3>

            <p>
              Create school notices, meeting agendas and
              staff duty rosters with AI.
            </p>

            <button onClick={() => setPage("manager")}>
              Enter Manager Portal →
            </button>

          </div>

        </div>

        <p className="footer">
          Developed by Ezra Yalley. Email: ezra.yalley@gmail.com
        </p>

      </div>
    </div>
  );
}

export default App;