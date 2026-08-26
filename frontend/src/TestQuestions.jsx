import { useState } from "react";
import "./TestQuestions.css";
import { buildTestQuestionsPrompt } from "./testQuestionsPromptTemplate";

function TestQuestions({ onBack }) {

  const [formData, setFormData] = useState({
    educationLevel: "",
    className: "",
    subject: "",
    topic: "",
    numberOfQuestions: "10",
    questionType: "Mixed",
    difficulty: "Medium",
    totalMarks: "20",
    learningObjectives: "",
    additionalInformation: ""
  });

  const [generatedTest, setGeneratedTest] = useState(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);


  // =========================================
  // Handle form changes
  // =========================================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

  };


  // =========================================
  // Generate Test
  // =========================================

  const handleGenerate = async () => {

    const prompt = buildTestQuestionsPrompt(formData);

    console.log("Generated Test Prompt:");
    console.log(prompt);

    setIsGenerating(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/generate-test-questions",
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

      console.log("Test response from backend:");
      console.log(data);

      if (!response.ok) {

        throw new Error(
          data.detail ||
          "Failed to generate test questions."
        );

      }


      setGeneratedTest(data.test);

      setShowAnswerKey(false);


    } catch (error) {

      console.error(
        "Error generating test:",
        error
      );

      alert(
        "Unable to generate the test questions. " +
        "Please make sure the EduLead AI backend is running."
      );


    } finally {

      setIsGenerating(false);

    }

  };


  // =========================================
  // Create another test
  // =========================================

  const handleNewTest = () => {

    setGeneratedTest(null);
    setShowAnswerKey(false);

  };


  // =========================================
  // Print
  // =========================================

  const handlePrint = () => {

    window.print();

  };


  // =========================================
  // Get questions from generated response
  // =========================================

  const getQuestions = () => {

    if (!generatedTest) {
      return [];
    }


    // Structure 1:
    // sections -> questions

    if (
      Array.isArray(generatedTest.sections) &&
      generatedTest.sections.length > 0
    ) {

      const allQuestions = [];

      generatedTest.sections.forEach(
        (section) => {

          if (
            Array.isArray(section.questions)
          ) {

            section.questions.forEach(
              (question) => {

                allQuestions.push({
                  ...question,

                  sectionTitle:
                    section.section_title ||
                    section.title ||
                    ""
                });

              }
            );

          }

        }
      );

      return allQuestions;

    }


    // Structure 2:
    // questions directly inside generatedTest

    if (
      Array.isArray(generatedTest.questions)
    ) {

      return generatedTest.questions;

    }


    // Structure 3:
    // items directly inside generatedTest

    if (
      Array.isArray(generatedTest.items)
    ) {

      return generatedTest.items;

    }


    return [];

  };


  // =========================================
  // Display questions
  // =========================================

  const questions = getQuestions();


  // =========================================
  // Render question text
  // =========================================

  const getQuestionText = (question) => {

    return (
      question.question ||
      question.question_text ||
      question.text ||
      question.prompt ||
      question.questionText ||
      ""
    );

  };


  // =========================================
  // Render answer
  // =========================================

  const getAnswer = (question) => {

    return (
      question.answer ||
      question.correct_answer ||
      question.correctAnswer ||
      question.correct_option ||
      ""
    );

  };


  // =========================================
  // Render marks
  // =========================================

  const getMarks = (question) => {

    return (
      question.marks ||
      question.mark ||
      question.points ||
      ""
    );

  };


  return (

    <div className="test-page">


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="test-header">

        <button
          className="test-back-button"
          onClick={onBack}
        >
          ← Back
        </button>


        <div className="test-title">

          <div className="test-icon">
            📝
          </div>

          <div>

            <h1>
              Test Questions
            </h1>

            <p>
              Curriculum-aligned assessments
              with EduLead AI.
            </p>

          </div>

        </div>

      </div>


      {/* =====================================
          GENERATION FORM
      ====================================== */}

      {!generatedTest && (

        <div className="test-form-container">

          <div className="test-introduction">

            <h2>
              Assessment Information
            </h2>

            <p>
              Provide the details of the assessment.
              EduLead AI will generate appropriate
              questions based on your selections.
            </p>

          </div>


          <div className="test-form">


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

                <option>Primary 1</option>
                <option>Primary 2</option>
                <option>Primary 3</option>
                <option>Primary 4</option>
                <option>Primary 5</option>
                <option>Primary 6</option>

                <option>JHS 1</option>
                <option>JHS 2</option>
                <option>JHS 3</option>

                <option>SHS 1</option>
                <option>SHS 2</option>
                <option>SHS 3</option>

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
                placeholder="e.g. Mathematics, Science, Physics"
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
                placeholder="e.g. Fractions"
              />

            </div>


            {/* Number of Questions */}

            <div className="form-group">

              <label>
                Number of Questions
              </label>

              <select
                name="numberOfQuestions"
                value={formData.numberOfQuestions}
                onChange={handleChange}
              >

                <option value="5">
                  5 Questions
                </option>

                <option value="10">
                  10 Questions
                </option>

                <option value="15">
                  15 Questions
                </option>

                <option value="20">
                  20 Questions
                </option>

                <option value="30">
                  30 Questions
                </option>

              </select>

            </div>


            {/* Question Type */}

            <div className="form-group">

              <label>
                Question Type
              </label>

              <select
                name="questionType"
                value={formData.questionType}
                onChange={handleChange}
              >

                <option value="Multiple Choice">
                  Multiple Choice
                </option>

                <option value="True or False">
                  True or False
                </option>

                <option value="Short Answer">
                  Short Answer
                </option>

                <option value="Mixed">
                  Mixed
                </option>

              </select>

            </div>


            {/* Difficulty */}

            <div className="form-group">

              <label>
                Difficulty
              </label>

              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >

                <option value="Easy">
                  Easy
                </option>

                <option value="Medium">
                  Medium
                </option>

                <option value="Challenging">
                  Challenging
                </option>

              </select>

            </div>


            {/* Total Marks */}

            <div className="form-group">

              <label>
                Total Marks
              </label>

              <input
                type="number"
                name="totalMarks"
                value={formData.totalMarks}
                onChange={handleChange}
                min="1"
                placeholder="e.g. 20"
              />

            </div>


            {/* Learning Objectives */}

            <div className="form-group full-width">

              <label>
                Learning Objectives
              </label>

              <textarea
                name="learningObjectives"
                value={formData.learningObjectives}
                onChange={handleChange}
                placeholder="What should students demonstrate they understand?"
                rows="4"
              />

            </div>


            {/* Additional Information */}

            <div className="form-group full-width">

              <label>
                Additional Instructions
              </label>

              <textarea
                name="additionalInformation"
                value={formData.additionalInformation}
                onChange={handleChange}
                placeholder="Optional: Add curriculum requirements, special instructions, learner needs, etc."
                rows="4"
              />

            </div>


            {/* Generate */}

            <div className="form-actions">

              <button
                type="button"
                className="generate-test-button"
                onClick={handleGenerate}
                disabled={isGenerating}
              >

                {isGenerating
                  ? "⏳ Generating Test..."
                  : "✨ Generate Test Questions"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          GENERATED TEST
      ====================================== */}

      {generatedTest && (

        <div className="generated-test-container">


          {/* Controls */}

          <div className="test-controls">

            <button
              className="secondary-test-button"
              onClick={handleNewTest}
            >
              + Create Another Test
            </button>


            <button
              className="secondary-test-button"
              onClick={() =>
                setShowAnswerKey(!showAnswerKey)
              }
            >

              {showAnswerKey
                ? "Hide Answer Key"
                : "Show Answer Key"}

            </button>


            <button
              className="print-test-button"
              onClick={handlePrint}
            >
              🖨️ Print/Download Test
            </button>

          </div>


          {/* =================================
              TEST PAPER
          ================================== */}

          <div className="test-paper">


            {/* Header */}

            <div className="test-paper-header">

              <h1>
                {generatedTest.school_name ||
                  generatedTest.schoolName ||
                  "SCHOOL ASSESSMENT"}
              </h1>


              <h2>
                {generatedTest.assessment_title ||
                  generatedTest.assessmentTitle ||
                  "Test Questions"}
              </h2>


              <div className="test-meta">

                <div>
                  <strong>Subject:</strong>{" "}
                  {generatedTest.subject ||
                    formData.subject}
                </div>

                <div>
                  <strong>Class:</strong>{" "}
                  {generatedTest.class_name ||
                    generatedTest.className ||
                    formData.className}
                </div>

                <div>
                  <strong>Topic:</strong>{" "}
                  {generatedTest.topic ||
                    formData.topic}
                </div>

                <div>
                  <strong>Total Marks:</strong>{" "}
                  {generatedTest.total_marks ||
                    generatedTest.totalMarks ||
                    formData.totalMarks}
                </div>

              </div>


              <div className="student-information">

                <div>
                  <strong>Name:</strong>
                  <span></span>
                </div>

                <div>
                  <strong>Date:</strong>
                  <span></span>
                </div>

              </div>

            </div>


            {/* Instructions */}

            {generatedTest.instructions && (

              <div className="test-instructions">

                <h3>
                  Instructions
                </h3>

                <p>
                  {generatedTest.instructions}
                </p>

              </div>

            )}


            {/* =================================
                QUESTIONS
            ================================== */}

            <div className="questions-section">


              {questions.length === 0 ? (

                <div className="no-questions-message">

                  <p>
                    The test was generated, but the
                    questions could not be displayed.
                  </p>

                  <p>
                    Please check the browser console
                    for the generated response.
                  </p>

                </div>

              ) : (

                questions.map(
                  (question, questionIndex) => (

                    <div
                      className="test-question"
                      key={questionIndex}
                    >


                      {/* Question */}

                      <div className="question-header">

                        <strong>
                          {question.number ||
                            question.question_number ||
                            questionIndex + 1}.
                        </strong>


                        <span>
                          {getQuestionText(question)}
                        </span>


                        {getMarks(question) && (

                          <span className="question-marks">

                            [
                            {getMarks(question)}
                            {" "}
                            mark
                            {Number(getMarks(question)) !== 1
                              ? "s"
                              : ""}
                            ]

                          </span>

                        )}

                      </div>


                      {/* =================================
                          OPTIONS
                      ================================== */}

                      {Array.isArray(question.options) &&
                        question.options.length > 0 && (

                        <div className="question-options">

                          {question.options.map(
                            (option, optionIndex) => (

                              <div
                                className="question-option"
                                key={optionIndex}
                              >

                                <strong>
                                  {String.fromCharCode(
                                    65 + optionIndex
                                  )}.
                                </strong>

                                <span>
                                  {typeof option === "object"
                                    ? (
                                      option.text ||
                                      option.label ||
                                      option.value ||
                                      ""
                                    )
                                    : option}
                                </span>

                              </div>

                            )
                          )}

                        </div>

                      )}


                      {/* =================================
                          TRUE / FALSE
                      ================================== */}

                      {(
                        question.type === "True or False" ||
                        question.type === "true_false" ||
                        question.question_type === "True or False"
                      ) && !question.options && (

                        <div className="question-options">

                          <div className="question-option">
                            <strong>A.</strong>
                            <span>True</span>
                          </div>

                          <div className="question-option">
                            <strong>B.</strong>
                            <span>False</span>
                          </div>

                        </div>

                      )}


                      {/* =================================
                          ANSWER SPACE
                      ================================== */}

                      {question.answer_space && (

                        <div className="answer-space">

                          {Array.from({
                            length: Number(
                              question.answer_space
                            )
                          }).map(
                            (_, index) => (

                              <div
                                className="answer-line"
                                key={index}
                              ></div>

                            )
                          )}

                        </div>

                      )}


                      {/* =================================
                          ANSWER KEY
                      ================================== */}

                      {showAnswerKey && (

                        <div className="answer-key">

                          <strong>
                            Answer:
                          </strong>{" "}

                          {getAnswer(question)}


                          {(
                            question.explanation ||
                            question.answer_explanation
                          ) && (

                            <p>

                              <strong>
                                Explanation:
                              </strong>{" "}

                              {question.explanation ||
                                question.answer_explanation}

                            </p>

                          )}

                        </div>

                      )}

                    </div>

                  )

                )

              )}

            </div>


            {/* Footer */}

            <div className="test-paper-footer">

               © 2026 Ezra Yalley. EduLead AI. All rights reserved.

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default TestQuestions;