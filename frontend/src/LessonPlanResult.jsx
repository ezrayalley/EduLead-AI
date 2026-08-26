import "./LessonPlanResult.css";

function LessonPlanResult({ lessonPlan, formData, onBack }) {
  return (
    <div className="result-page">

      <div className="result-header">

        <button
          className="result-back-button"
          onClick={onBack}
        >
          ← Back to Lesson Form
        </button>

        <div className="result-title">

          <div className="result-icon">
            ✨
          </div>

          <div>
            <h1>Generated Lesson Plan</h1>

            <p>
              Your AI-generated lesson plan is ready for review.
            </p>
          </div>

        </div>

      </div>


      <div className="result-container">

        {/* Lesson Information */}

        <div className="lesson-summary">

          <h2>
            {formData.topic || "Lesson Plan"}
          </h2>

          <div className="summary-details">

            <span>
              <strong>Level:</strong>{" "}
              {formData.educationLevel}
            </span>

            <span>
              <strong>Class:</strong>{" "}
              {formData.className}
            </span>

            <span>
              <strong>Subject:</strong>{" "}
              {formData.subject}
            </span>

            <span>
              <strong>Duration:</strong>{" "}
              {formData.duration}
            </span>

            <span>
              <strong>Class Size:</strong>{" "}
              {formData.classSize}
            </span>

          </div>

        </div>


        {/* AI Generated Content */}

        <div className="ai-result-card">

          <div className="ai-result-label">
            <span>✨</span>
            AI-Generated Lesson Plan
          </div>


          <div className="lesson-plan-content">

            {lessonPlan ? (
              <pre>{lessonPlan}</pre>
            ) : (
              <p>
                No lesson plan has been generated yet.
              </p>
            )}

          </div>

        </div>


        {/* Actions */}

        <div className="result-actions">

          <button
            className="result-action secondary"
            onClick={() => {
              navigator.clipboard.writeText(lessonPlan);
            }}
          >
            📋 Copy Lesson Plan
          </button>

          <button
            className="result-action primary"
            onClick={onBack}
          >
            ✏️ Edit Lesson
          </button>

        </div>


        <div className="ai-disclaimer">

          <strong>AI-generated content</strong>

          <p>
            Please review the generated lesson plan and adapt it
            to your students' needs, curriculum requirements and
            classroom context before use.
          </p>

        </div>

      </div>

    </div>
  );
}

export default LessonPlanResult;