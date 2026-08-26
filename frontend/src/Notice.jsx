import { useState } from "react";
import "./Notice.css";
import { buildNoticePrompt } from "./noticePromptTemplates";

function Notice({ onBack }) {
  const [formData, setFormData] = useState({
    noticeType: "",
    audience: "",
    topic: "",
    date: "",
    time: "",
    location: "",
    tone: "",
    additionalInformation: ""
  });

  const [generatedNotice, setGeneratedNotice] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // ==========================================
  // HANDLE FORM INPUTS
  // ==========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // ==========================================
  // GENERATE NOTICE
  // ==========================================

  const handleGenerate = async () => {
    if (!formData.noticeType) {
      alert("Please select a notice type.");
      return;
    }

    if (!formData.audience) {
      alert("Please select the intended audience.");
      return;
    }

    if (!formData.topic.trim()) {
      alert("Please enter the topic or issue.");
      return;
    }

    const prompt = buildNoticePrompt(formData);

    console.log("================================");
    console.log("GENERATED NOTICE PROMPT");
    console.log("================================");
    console.log(prompt);

    setIsGenerating(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-notice",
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

      console.log("================================");
      console.log("NOTICE RESPONSE FROM BACKEND");
      console.log("================================");
      console.log(data);

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to generate notice."
        );
      }

      if (!data.notice) {
        throw new Error(
          "The backend did not return a notice."
        );
      }

      setGeneratedNotice(data.notice);

    } catch (error) {
      console.error(
        "ERROR GENERATING NOTICE:",
        error
      );

      alert(
        "Unable to generate the notice.\n\n" +
        "Please make sure the EduLead AI backend is running " +
        "and try again."
      );

    } finally {
      setIsGenerating(false);
    }
  };

  // ==========================================
  // CREATE ANOTHER NOTICE
  // ==========================================

  const handleNewNotice = () => {
    setGeneratedNotice(null);
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="notice-page">

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="notice-header">

        <button
          className="notice-back-button"
          onClick={onBack}
        >
          ← Back
        </button>

        <div className="notice-title">

          <div className="notice-icon">
            📢
          </div>

          <div>
            <h1>
              School Notice
            </h1>

            <p>
              A clear and professional
              notice by EduLead AI.
            </p>
          </div>

        </div>

      </div>


      {/* =====================================
          NOTICE FORM
      ====================================== */}

      {!generatedNotice && (

        <div className="notice-form-container">

          <div className="notice-introduction">

            <h2>
              Notice Information
            </h2>

            <p>
              Provide the details of the announcement.
              EduLead AI will transform your information
              into a professional school notice.
            </p>

          </div>


          <div className="notice-form">

            {/* =================================
                NOTICE TYPE
            ================================== */}

            <div className="form-group">

              <label htmlFor="noticeType">
                Notice Type
              </label>

              <select
                id="noticeType"
                name="noticeType"
                value={formData.noticeType}
                onChange={handleChange}
              >

                <option value="">
                  Select notice type
                </option>

                <option value="General Announcement">
                  General Announcement
                </option>

                <option value="School Event">
                  School Event
                </option>

                <option value="Parent Meeting">
                  Parent Meeting
                </option>

                <option value="Staff Meeting">
                  Staff Meeting
                </option>

                <option value="Examination">
                  Examination
                </option>

                <option value="School Closure">
                  School Closure
                </option>

                <option value="Reminder">
                  Reminder
                </option>

                <option value="Emergency Announcement">
                  Emergency Announcement
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>


            {/* =================================
                AUDIENCE
            ================================== */}

            <div className="form-group">

              <label htmlFor="audience">
                Intended Audience
              </label>

              <select
                id="audience"
                name="audience"
                value={formData.audience}
                onChange={handleChange}
              >

                <option value="">
                  Select audience
                </option>

                <option value="Parents">
                  Parents
                </option>

                <option value="Students">
                  Students
                </option>

                <option value="Teachers">
                  Teachers
                </option>

                <option value="School Staff">
                  School Staff
                </option>

                <option value="Parents and Students">
                  Parents and Students
                </option>

                <option value="Parents, Students and Staff">
                  Parents, Students and Staff
                </option>

              </select>

            </div>


            {/* =================================
                TOPIC
            ================================== */}

            <div className="form-group full-width">

              <label htmlFor="topic">
                Topic / Issue
              </label>

              <input
                id="topic"
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="e.g. Parent-Teacher Meeting"
              />

            </div>


            {/* =================================
                DATE
            ================================== */}

            <div className="form-group">

              <label htmlFor="date">
                Date
              </label>

              <input
                id="date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />

            </div>


            {/* =================================
                TIME
            ================================== */}

            <div className="form-group">

              <label htmlFor="time">
                Time
              </label>

              <input
                id="time"
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />

            </div>


            {/* =================================
                LOCATION
            ================================== */}

            <div className="form-group">

              <label htmlFor="location">
                Location
              </label>

              <input
                id="location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. School Hall"
              />

            </div>


            {/* =================================
                COMMUNICATION TONE
            ================================== */}

            <div className="form-group">

              <label htmlFor="tone">
                Communication Tone
              </label>

              <select
                id="tone"
                name="tone"
                value={formData.tone}
                onChange={handleChange}
              >

                <option value="">
                  Select tone
                </option>

                <option value="Formal">
                  Formal
                </option>

                <option value="Friendly">
                  Friendly
                </option>

                <option value="Professional">
                  Professional
                </option>

                <option value="Urgent">
                  Urgent
                </option>

                <option value="Warm and Welcoming">
                  Warm and Welcoming
                </option>

              </select>

            </div>


            {/* =================================
                ADDITIONAL INFORMATION
            ================================== */}

            <div className="form-group full-width">

              <label htmlFor="additionalInformation">
                Additional Information
              </label>

              <textarea
                id="additionalInformation"
                name="additionalInformation"
                value={formData.additionalInformation}
                onChange={handleChange}
                placeholder="Add any other important information that should appear in the notice..."
                rows="5"
              />

            </div>


            {/* =================================
                GENERATE BUTTON
            ================================== */}

            <div className="form-actions">

              <button
                type="button"
                className="generate-notice-button"
                onClick={handleGenerate}
                disabled={isGenerating}
              >

                {isGenerating
                  ? "⏳ Generating Notice..."
                  : "✨ Generate Notice"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          GENERATED NOTICE
      ====================================== */}

      {generatedNotice && (

        <div className="notice-result-container">

          <div className="notice-result-header">

            <button
              type="button"
              className="new-notice-button"
              onClick={handleNewNotice}
            >
              + Create Another Notice
            </button>

          </div>


          {/* =================================
              NOTICE DOCUMENT
          ================================== */}

          <div className="notice-document">

            {/* Title */}

            <h1>
              {generatedNotice.title}
            </h1>


            {/* Notice Information */}

            <div className="notice-details">

              {generatedNotice.notice_type && (
                <p>
                  <strong>Notice Type:</strong>{" "}
                  {generatedNotice.notice_type}
                </p>
              )}

              {generatedNotice.audience && (
                <p>
                  <strong>To:</strong>{" "}
                  {generatedNotice.audience}
                </p>
              )}

              {generatedNotice.date && (
                <p>
                  <strong>Date:</strong>{" "}
                  {generatedNotice.date}
                </p>
              )}

              {generatedNotice.time && (
                <p>
                  <strong>Time:</strong>{" "}
                  {generatedNotice.time}
                </p>
              )}

              {generatedNotice.location && (
                <p>
                  <strong>Location:</strong>{" "}
                  {generatedNotice.location}
                </p>
              )}

            </div>


            <hr />


            {/* Notice Body */}

            <div className="notice-body">

              {generatedNotice.body && (
                <p>
                  {generatedNotice.body}
                </p>
              )}

            </div>


            {/* Closing */}

            {generatedNotice.closing && (

              <div className="notice-closing">

                <p>
                  {generatedNotice.closing}
                </p>

              </div>

            )}


            {/* COPYRIGHT */}

            <div className="notice-copyright">
             © 2026 Ezra Yalley. EduLead AI. All rights reserved.
            </div>


                      </div>

                    </div>

                  )}

                </div>
             );
            }

            export default Notice;