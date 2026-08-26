import { useState } from "react";
import "./MeetingAgenda.css";
import { buildMeetingAgendaPrompt } from "./meetingAgendaPromptTemplates";

function MeetingAgenda({ onBack }) {
  const [formData, setFormData] = useState({
    meetingType: "",
    meetingTitle: "",
    date: "",
    time: "",
    duration: "",
    location: "",
    participants: "",
    keyIssues: "",
    additionalInformation: ""
  });

  const [generatedAgenda, setGeneratedAgenda] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleGenerate = async () => {
    const prompt = buildMeetingAgendaPrompt(formData);

    setIsGenerating(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-meeting-agenda",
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

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to generate meeting agenda."
        );
      }

      setGeneratedAgenda(data.agenda);

    } catch (error) {
      console.error("Error generating meeting agenda:", error);

      alert(
        "Unable to generate the meeting agenda. " +
        "Please make sure the EduLead AI backend is running."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNewAgenda = () => {
    setGeneratedAgenda(null);
  };

  return (
    <div className="meeting-page">

      {/* HEADER */}

      <div className="meeting-header">

        <button
          className="meeting-back-button"
          onClick={onBack}
        >
          ← Back
        </button>

        <div className="meeting-title">

        </div>

      </div>


      {/* =========================================
          FORM
      ========================================== */}

      {!generatedAgenda && (

        <div className="meeting-form-container">

          <div className="meeting-introduction">

            <h2>
              Meeting Information
            </h2>

            <p>
              Provide the details of the meeting and the issues
              you want to discuss. EduLead AI will create a
              structured and practical meeting agenda.
            </p>

          </div>


          <div className="meeting-form">

            {/* Meeting Type */}

            <div className="form-group">

              <label htmlFor="meetingType">
                Meeting Type
              </label>

              <select
                id="meetingType"
                name="meetingType"
                value={formData.meetingType}
                onChange={handleChange}
              >

                <option value="">
                  Select meeting type
                </option>

                <option>Staff Meeting</option>
                <option>Management Meeting</option>
                <option>Parent Meeting</option>
                <option>Department Meeting</option>
                <option>Emergency Meeting</option>
                <option>School Board Meeting</option>
                <option>Other</option>

              </select>

            </div>


            {/* Meeting Title */}

            <div className="form-group">

              <label htmlFor="meetingTitle">
                Meeting Title
              </label>

              <input
                id="meetingTitle"
                type="text"
                name="meetingTitle"
                value={formData.meetingTitle}
                onChange={handleChange}
                placeholder="e.g. Term 2 Staff Meeting"
              />

            </div>


            {/* Date */}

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


            {/* Time */}

            <div className="form-group">

              <label htmlFor="time">
                Start Time
              </label>

              <input
                id="time"
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />

            </div>


            {/* Duration */}

            <div className="form-group">

              <label htmlFor="duration">
                Meeting Duration
              </label>

              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
              >

                <option value="">
                  Select duration
                </option>

                <option>30 minutes</option>
                <option>45 minutes</option>
                <option>1 hour</option>
                <option>1 hour 30 minutes</option>
                <option>2 hours</option>
                <option>More than 2 hours</option>

              </select>

            </div>


            {/* Location */}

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
                placeholder="e.g. Conference Room"
              />

            </div>


            {/* Participants */}

            <div className="form-group full-width">

              <label htmlFor="participants">
                Participants
              </label>

              <textarea
                id="participants"
                name="participants"
                value={formData.participants}
                onChange={handleChange}
                placeholder="e.g. Headteacher, teachers, heads of department..."
                rows="3"
              />

            </div>


            {/* Key Issues */}

            <div className="form-group full-width">

              <label htmlFor="keyIssues">
                Key Issues / Discussion Points
              </label>

              <textarea
                id="keyIssues"
                name="keyIssues"
                value={formData.keyIssues}
                onChange={handleChange}
                placeholder="List the important issues or topics that should be discussed..."
                rows="5"
              />

            </div>


            {/* Additional Information */}

            <div className="form-group full-width">

              <label htmlFor="additionalInformation">
                Additional Information
              </label>

              <textarea
                id="additionalInformation"
                name="additionalInformation"
                value={formData.additionalInformation}
                onChange={handleChange}
                placeholder="Add any other information, expected outcomes, previous decisions, or special requirements..."
                rows="5"
              />

            </div>


            {/* Generate Button */}

            <div className="form-actions">

              <button
                type="button"
                className="generate-meeting-button"
                onClick={handleGenerate}
                disabled={isGenerating}
              >

                {isGenerating
                  ? "⏳ Generating Meeting Agenda..."
                  : "✨ Generate Meeting Agenda"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =========================================
          GENERATED AGENDA
      ========================================== */}

      {generatedAgenda && (

        <div className="agenda-result-container">

          <div className="agenda-result-header">

            <div>

              <h2>
                📋Meeting Agenda
              </h2>

              <p>
                A well designed Agenda by EduLead AI.
              </p>

            </div>

            <button
              className="new-agenda-button"
              onClick={handleNewAgenda}
            >
              + Create Another Agenda
            </button>

          </div>


          {/* Meeting Document */}

          <div className="agenda-document">

            <div className="agenda-document-header">

              <h1>
                {generatedAgenda.meeting_title}
              </h1>

            </div>


            {/* Meeting Details */}

            <div className="agenda-details">

              <div className="agenda-detail-card">

                <span>
                  Meeting Type
                </span>

                <strong>
                  {generatedAgenda.meeting_details?.meeting_type || "-"}
                </strong>

              </div>


              <div className="agenda-detail-card">

                <span>
                  Date
                </span>

                <strong>
                  {generatedAgenda.meeting_details?.date || "-"}
                </strong>

              </div>


              <div className="agenda-detail-card">

                <span>
                  Time
                </span>

                <strong>
                  {generatedAgenda.meeting_details?.time || "-"}
                </strong>

              </div>


              <div className="agenda-detail-card">

                <span>
                  Duration
                </span>

                <strong>
                  {generatedAgenda.meeting_details?.duration || "-"}
                </strong>

              </div>


              <div className="agenda-detail-card">

                <span>
                  Location
                </span>

                <strong>
                  {generatedAgenda.meeting_details?.location || "-"}
                </strong>

              </div>

            </div>



            {/* Agenda Items */}

            <div className="agenda-section">

              <h3>
                📝 Agenda Items
              </h3>

              <div className="agenda-table-wrapper">

                <table className="agenda-table">

                  <thead>

                    <tr>
                      <th>#</th>
                      <th>Agenda Item</th>
                      <th>Description</th>
                      <th>Time</th>
                    </tr>

                  </thead>

                  <tbody>

                    {generatedAgenda.agenda_items?.map(
                      (item, index) => (

                        <tr key={index}>

                          <td>
                            {item.item_number || index + 1}
                          </td>

                          <td>
                            <strong>
                              {item.item}
                            </strong>
                          </td>

                          <td>
                            {item.description}
                          </td>

                          <td>
                            {item.allocated_time}
                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>


            {/* Action Points */}

            <div className="agenda-section">

              <h3>
                ✅ Key Decisions / Action Points
              </h3>

              {generatedAgenda.key_decisions_or_action_points?.length > 0 ? (

                <ul>

                  {generatedAgenda.key_decisions_or_action_points.map(
                    (point, index) => (
                      <li key={index}>
                        {point}
                      </li>
                    )
                  )}

                </ul>

              ) : (

                <p>
                  No specific action points were provided.
                </p>

              )}

            </div>


            {/* Closing */}

            <div className="agenda-section agenda-closing">

              <h3>
                🔔 Closing
              </h3>

              <p>
                {generatedAgenda.closing}
              </p>

            </div>


            <div className="agenda-document-footer">
              © 2026 Ezra Yalley. EduLead AI. All rights reserved.
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default MeetingAgenda;