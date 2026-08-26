import { useState } from "react";
import "./LessonPlan.css";
import { buildLessonPlanPrompt } from "./promptTemplates";

function LessonPlan({ onBack }) {

  const [formData, setFormData] = useState({
    educationLevel: "",
    className: "",
    subject: "",
    topic: "",
    duration: "",
    classSize: "",
    learningObjectives: "",
    additionalInformation: ""
  });

  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);


  // Handle form changes
  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };


  // Generate lesson plan
  const handleGenerate = async () => {

    const prompt = buildLessonPlanPrompt(formData);

    console.log("Generated AI Prompt:");
    console.log(prompt);

    setIsGenerating(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/generate-lesson-plan",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            prompt: prompt
          })
        }
      );

      const data = await response.json();

      console.log("Response from backend:");
      console.log(data);

      if (!response.ok) {

        throw new Error(
          data.detail || "Failed to generate lesson plan."
        );

      }


      // Gemini returns the JSON as text.
      // Convert it into a JavaScript object.

      let lessonPlan;

      if (typeof data.lesson_plan === "string") {

        lessonPlan = JSON.parse(data.lesson_plan);

      } else {

        lessonPlan = data.lesson_plan;

      }

      console.log("Parsed Lesson Plan:");
      console.log(lessonPlan);

      setGeneratedPlan(lessonPlan);

    } catch (error) {

      console.error(
        "Error generating lesson plan:",
        error
      );

      alert(
        "Unable to generate the lesson plan. " +
        "Please try again."
      );

    } finally {

      setIsGenerating(false);

    }

  };


  // Create another lesson plan
  const handleNewPlan = () => {

    setGeneratedPlan(null);

  };


  return (

    <div className="lesson-page">


      {/* =====================================
          HEADER
          ===================================== */}

      <div className="lesson-header">

        <button
          className="lesson-back-button"
          onClick={onBack}
        >
          ← Back
        </button>


        <div className="lesson-title">

          <div className="lesson-icon">
            📚
          </div>

          <div>

            <h1>
              Lesson Plan
            </h1>

            <p>
              A structured lesson plan by EduLead AI
            </p>

          </div>

        </div>

      </div>


      {/* =====================================
          LESSON FORM
          ===================================== */}

      {!generatedPlan && (

        <div className="lesson-form-container">

          <div className="form-introduction">

            <h2>
              Lesson Information
            </h2>

            <p>
              Tell us about the lesson you are planning.
              The information you provide will help the AI
              create an appropriate lesson plan.
            </p>

          </div>


          <div className="lesson-form">


            {/* Education Level */}

            <div className="form-group">

              <label>
                Education Level
              </label>

              <select
                name="educationLevel"
                value={formData.educationLevel}
                onChange={handleChange}
              >

                <option value="">
                  Select education level
                </option>

                <option value="Primary">
                  Primary
                </option>

                <option value="Junior High School">
                  Junior High School
                </option>

                <option value="Senior High School">
                  Senior High School
                </option>

              </select>

            </div>


            {/* Class */}

            <div className="form-group">

              <label>
                Class
              </label>

              <select
                name="className"
                value={formData.className}
                onChange={handleChange}
              >

                <option value="">
                  Select class
                </option>

                <option value="Primary 1">
                  Primary 1
                </option>

                <option value="Primary 2">
                  Primary 2
                </option>

                <option value="Primary 3">
                  Primary 3
                </option>

                <option value="Primary 4">
                  Primary 4
                </option>

                <option value="Primary 5">
                  Primary 5
                </option>

                <option value="Primary 6">
                  Primary 6
                </option>

                <option value="JHS 1">
                  JHS 1
                </option>

                <option value="JHS 2">
                  JHS 2
                </option>

                <option value="JHS 3">
                  JHS 3
                </option>

                <option value="SHS 1">
                  SHS 1
                </option>

                <option value="SHS 2">
                  SHS 2
                </option>

                <option value="SHS 3">
                  SHS 3
                </option>

              </select>

            </div>


            {/* Subject */}

            <div className="form-group">

              <label>
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Science, Mathematics, Physics"
              />

            </div>


            {/* Topic */}

            <div className="form-group">

              <label>
                Topic
              </label>

              <input
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="e.g. Environmental Pollution"
              />

            </div>


            {/* Lesson Duration */}

            <div className="form-group">

              <label>
                Lesson Duration
              </label>

              <select
                name="duration"
                value={formData.duration}
                onChange={handleChange}
              >

                <option value="">
                  Select duration
                </option>

                <option value="30 minutes">
                  30 minutes
                </option>

                <option value="40 minutes">
                  40 minutes
                </option>

                <option value="45 minutes">
                  45 minutes
                </option>

                <option value="60 minutes">
                  60 minutes
                </option>

                <option value="90 minutes">
                  90 minutes
                </option>

              </select>

            </div>


            {/* Class Size */}

            <div className="form-group">

              <label>
                Class Size
              </label>

              <input
                type="number"
                name="classSize"
                value={formData.classSize}
                onChange={handleChange}
                placeholder="e.g. 30"
                min="1"
              />

            </div>


            {/* Learning Goals */}

            <div className="form-group full-width">

              <label>
                Learning Goals
              </label>

              <textarea
                name="learningObjectives"
                value={formData.learningObjectives}
                onChange={handleChange}
                placeholder="What should students be able to know or do by the end of the lesson?"
                rows="4"
              />

            </div>


            {/* Additional Information */}

            <div className="form-group full-width">

              <label>
                Additional Information
              </label>

              <textarea
                name="additionalInformation"
                value={formData.additionalInformation}
                onChange={handleChange}
                placeholder="Optional: Add teaching context, learner needs, available materials, special requirements, etc."
                rows="4"
              />

            </div>


            {/* Generate Button */}

            <div className="form-actions">

              <button
                type="button"
                className="generate-button"
                onClick={handleGenerate}
                disabled={isGenerating}
              >

                {isGenerating
                  ? "⏳ Generating Lesson Plan..."
                  : "✨ Generate Lesson Plan"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          GENERATED LESSON PLAN
          ===================================== */}

      {generatedPlan && (

        <div className="lesson-result-container">


          {/* Result Header */}

          <div className="lesson-result-header">

            <div>

              <span className="result-icon">
                ✨
              </span>

              <div>

                <h2>
                  {generatedPlan.lesson_title ||
                    formData.topic ||
                    "AI-Generated Lesson Plan"}
                </h2>

              </div>

            </div>


            <div className="result-actions">

              <button
                className="pdf-button"
                onClick={() => window.print()}
              >
              📄 Download / Save as PDF
              </button>

              <button
                className="new-plan-button"
                onClick={handleNewPlan}
              >
                + Create Another Plan
              </button>

            </div>

          </div>


          {/* Lesson Information */}

          <div className="lesson-info-grid">

            <div className="info-card">

              <span>
                Subject
              </span>

              <strong>
                {generatedPlan.subject ||
                  formData.subject}
              </strong>

            </div>


            <div className="info-card">

              <span>
                Class
              </span>

              <strong>
                {generatedPlan.class ||
                  formData.className}
              </strong>

            </div>


            <div className="info-card">

              <span>
                Duration
              </span>

              <strong>
                {generatedPlan.duration ||
                  formData.duration}
              </strong>

            </div>


            <div className="info-card">

              <span>
                Class Size
              </span>

              <strong>
                {generatedPlan.class_size ||
                  formData.classSize}
              </strong>

            </div>

          </div>


          {/* Learning Objectives */}

          {generatedPlan.learning_objectives && (

            <div className="lesson-section">

              <h3>
                🎯 Indicator/Learning Objectives
              </h3>

              <ul>

                {generatedPlan.learning_objectives.map(
                  (objective, index) => (

                    <li key={index}>
                      {objective}
                    </li>

                  )
                )}

              </ul>

            </div>

          )}


          {/* Materials */}

          {generatedPlan.materials && (

            <div className="lesson-section">

              <h3>
                🧰 Teaching & Learning Materials
              </h3>

              <ul>

                {generatedPlan.materials.map(
                  (material, index) => (

                    <li key={index}>
                      {material}
                    </li>

                  )
                )}

              </ul>

            </div>

          )}


          {/* Lesson Procedure Table */}

          {generatedPlan.lesson_procedure && (

            <div className="lesson-section">

              <h3>
                📋 Lesson Procedure
              </h3>


              <div className="lesson-table-wrapper">

                <table className="lesson-table">

                  <thead>

                    <tr>

                      <th>
                        Stage
                      </th>

                      <th>
                        Time
                      </th>

                      <th>
                        Teacher Activity
                      </th>

                      <th>
                        Student Activity
                      </th>

                      <th>
                        Core Competencies
                      </th>

                      <th>
                        Assesement/Evaluation
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {generatedPlan.lesson_procedure.map(
                      (stage, index) => (

                        <tr key={index}>

                          <td>
                            <strong>
                              {stage.stage}
                            </strong>
                          </td>

                          <td>
                            {stage.time}
                          </td>

                          <td>
                            {stage.teacher_activity}
                          </td>

                          <td>
                            {stage.student_activity}
                          </td>

                          <td>
                            {stage.core_competencies}
                          </td>


                          <td>
                            {stage.evaluation}
                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}


          {/* Homework */}

          {generatedPlan.homework && (

            <div className="lesson-section">

              <h3>
                🏠 Homework/Extension
              </h3>

              <p>
                {generatedPlan.homework}
              </p>

            </div>

          )}


          {/* Fallback */}

          {!generatedPlan.lesson_procedure && (
            <div className="lesson-section">
             <h3>
                Generated Lesson Plan
              </h3>

             <pre>
               {JSON.stringify(generatedPlan, null, 2)}
              </pre>
            </div>
          )}

          {/* COPYRIGHT */}

          <div className="notice-copyright">
            © 2026 Ezra Yalley. EduLead AI. All rights reserved.
          </div>

          </div>

          )}

          </div>

          );

          }

          export default LessonPlan;