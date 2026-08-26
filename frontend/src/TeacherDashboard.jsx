import { useState } from "react";
import "./TeacherDashboard.css";
import LessonPlan from "./LessonPlan";
import Games from "./Games";
import TestQuestions from "./TestQuestions";

function TeacherDashboard({ onBack }) {
  const [tool, setTool] = useState("home");

  if (tool === "lesson-plan") {
    return (
      <LessonPlan
        onBack={() => setTool("home")}
      />
    );
  }
  if (tool === "games") {
    return (
      <Games
        onBack={() => setTool("home")}
      />
    );
  }
  if (tool === "test-questions") {
    return (
      <TestQuestions
        onBack={() => setTool("home")}
      />
    );
  }

  return (
    <div className="teacher-page">

      <div className="teacher-header">

        <button className="back-button" onClick={onBack}>
          ← Back
        </button>

        <div className="teacher-title">
          <div className="teacher-icon">👩‍🏫</div>

          <div>
            <h1>Teacher Portal</h1>
            <p>AI-powered tools to support your teaching</p>
          </div>
        </div>

      </div>


      <div className="teacher-content">

        <h2>What would you like to create?</h2>

        <div className="teacher-tools">

          <div className="tool-card">
            <div className="tool-icon">📚</div>

            <h3>Generate Lesson Plan</h3>

            <p>
              Create a structured, age-appropriate lesson plan
              based on your class, subject, topic and lesson duration.
            </p>

            <button onClick={() => setTool("lesson-plan")}>
              Create Lesson Plan →
            </button>
          </div>


          <div className="tool-card">
            <div className="tool-icon">🎮</div>

            <h3>Games for Teaching</h3>

            <p>
              Create engaging educational games that help
              students learn through interactive activities.
            </p>

            <button onClick={() => setTool("games")}>
              Create a Teaching Game →
            </button>
          </div>


          <div className="tool-card">
            <div className="tool-icon">📝</div>

            <h3>Test Questions</h3>

            <p>
              Generate assessment questions based on the
              class, subject, topic and desired difficulty.
            </p>

            <button onClick={() => setTool("test-questions")}>
              Generate Test Questions →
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

export default TeacherDashboard;