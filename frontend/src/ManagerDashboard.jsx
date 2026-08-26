import { useState } from "react";
import "./ManagerDashboard.css";
import Notice from "./Notice";
import MeetingAgenda from "./MeetingAgenda";
import StaffDutyRosters from "./StaffDutyRosters";

function ManagerDashboard({ onBack }) {

  const [page, setPage] = useState("manager");


  if (page === "notice") {
    return (
      <Notice
        onBack={() => setPage("manager")}
      />
    );
  }
  if (page === "meeting") {
    return (
      <MeetingAgenda
        onBack={() => setPage("manager")}
      />
    );
  }
  if (page === "staffDutyRosters") {
    return (
      <StaffDutyRosters
        onBack={() => setPage("manager")}
      />
   );
  }

  return (
    <div className="manager-page">

      <div className="manager-header">

        <button className="manager-back-button" onClick={onBack}>
          ← Back
        </button>

        <div className="manager-title">

          <div className="manager-icon">
            🏫
          </div>

          <div>
            <h1>School Manager</h1>
            <p>AI-powered tools to support school management and admnistration</p>
          </div>

        </div>

      </div>


      <div className="manager-content">

        <h2>What would you like to create?</h2>

        <div className="manager-tools">


          {/* Notice */}

          <div className="manager-tool-card">

            <div className="manager-tool-icon">
              📢
            </div>

            <h3>Generate Notices</h3>

            <p>
              Create clear and professional school notices
              for parents, students, teachers or staff.
            </p>

            <button onClick={() => setPage("notice")}>
              Generate Notices
            </button>

          </div>


          {/* Meeting Agenda */}

          <div className="manager-tool-card">

            <div className="manager-tool-icon">
              📋
            </div>

            <h3>Meeting Agenda</h3>

            <p>
              Create structured meeting agendas with
              topics, timings, participants and objectives.
            </p>

            <button onClick={() => setPage("meeting")}>
              Generate Meeting Agenda →
            </button>

          </div>


          {/* Staff Duty Roster */}

          <div className="manager-tool-card">

            <div className="manager-tool-icon">
              👥
            </div>

            <h3>Staff Duty Roster</h3>

            <p>
              Generate a proposed staff duty roster based
              on staff members, duty areas and school requirements.
            </p>

            <button onClick={() => setPage("staffDutyRosters")}>
              Create Duty Roster →
            </button>

          </div>

        </div>

      </div>


      <div className="manager-footer">
        
        <p className="footer">
          Developed by Ezra Yalley. Email: ezra.yalley@gmail.com
        </p>

      </div>

    </div>
  );
}

export default ManagerDashboard;