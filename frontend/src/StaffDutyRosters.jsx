import { useState } from "react";
import "./StaffDutyRosters.css";
import { buildStaffDutyRosterPrompt } from "./staffDutyRostersPromptTemplate";

function StaffDutyRosters({ onBack }) {

  const [formData, setFormData] = useState({
    schoolName: "",
    numberOfStaff: "",
    staffNames: "",
    dutyPeriod: "",
    startDate: "",
    endDate: "",
    dutyDays: "",
    dutyTypes: "",
    additionalInformation: ""
  });

  const [generatedRoster, setGeneratedRoster] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);


  // =========================================
  // HANDLE FORM CHANGES
  // =========================================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

  };


  // =========================================
  // GENERATE ROSTER
  // =========================================

  const handleGenerate = async () => {

    const prompt =
      buildStaffDutyRosterPrompt(formData);

    console.log("Generated Staff Duty Roster Prompt:");
    console.log(prompt);

    setIsGenerating(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/generate-staff-duty-roster",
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

      console.log(
        "Staff Duty Roster response:"
      );

      console.log(data);


      if (!response.ok) {

        throw new Error(
          data.detail ||
          "Failed to generate staff duty roster."
        );

      }


      setGeneratedRoster(data.roster);


    } catch (error) {

      console.error(
        "Error generating staff duty roster:",
        error
      );


      alert(
        "Unable to generate the staff duty roster. " +
        "Please make sure the EduLead AI backend is running."
      );


    } finally {

      setIsGenerating(false);

    }

  };


  // =========================================
  // CREATE NEW ROSTER
  // =========================================

  const handleNewRoster = () => {

    setGeneratedRoster(null);

  };


  // =========================================
  // PRINT ROSTER
  // =========================================

  const handlePrint = () => {

    window.print();

  };


  return (

    <div className="staff-roster-page">


      {/* =====================================
          HEADER
      ====================================== */}

      <div className="staff-roster-header">

        <button
          className="staff-roster-back-button"
          onClick={onBack}
        >
          ← Back
        </button>


        <div className="staff-roster-title">

          <div className="staff-roster-icon">
            👥
          </div>


          <div>

            <h1>
              Staff Duty Roster
            </h1>

            <p>
              A well organized roster with EduLead AI.
            </p>

          </div>

        </div>

      </div>



      {/* =====================================
          FORM
      ====================================== */}

      {!generatedRoster && (

        <div className="staff-roster-form-container">


          <div className="staff-roster-introduction">

            <h2>
              Duty Roster Information
            </h2>

            <p>
              Provide the staff and duty details.
              EduLead AI will create a balanced
              and practical duty roster.
            </p>

          </div>


          <div className="staff-roster-form">


            {/* SCHOOL NAME */}

            <div className="form-group">

              <label>
                School Name
              </label>

              <input
                type="text"
                name="schoolName"
                value={formData.schoolName}
                onChange={handleChange}
                placeholder="e.g. Sunrise Academy"
              />

            </div>



            {/* NUMBER OF STAFF */}

            <div className="form-group">

              <label>
                Number of Staff
              </label>

              <input
                type="number"
                name="numberOfStaff"
                value={formData.numberOfStaff}
                onChange={handleChange}
                min="1"
                placeholder="e.g. 15"
              />

            </div>



            {/* STAFF NAMES */}

            <div className="form-group full-width">

              <label>
                Staff Names
              </label>

              <textarea
                name="staffNames"
                value={formData.staffNames}
                onChange={handleChange}
                placeholder={
                  "Enter staff names separated by commas.\n" +
                  "e.g. Mr. Mensah, Mrs. Owusu, Mr. Asare"
                }
                rows="5"
              />

            </div>



            {/* DUTY PERIOD */}

            <div className="form-group">

              <label>
                Duty Period
              </label>

              <select
                name="dutyPeriod"
                value={formData.dutyPeriod}
                onChange={handleChange}
              >

                <option value="">
                  Select duty period
                </option>

                <option value="Weekly">
                  Weekly
                </option>

                <option value="Two Weeks">
                  Two Weeks
                </option>

                <option value="Monthly">
                  Monthly
                </option>

                <option value="Custom">
                  Custom Period
                </option>

              </select>

            </div>



            {/* START DATE */}

            <div className="form-group">

              <label>
                Start Date
              </label>

              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />

            </div>



            {/* END DATE */}

            <div className="form-group">

              <label>
                End Date
              </label>

              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />

            </div>



            {/* DUTY DAYS */}

            <div className="form-group">

              <label>
                Duty Days
              </label>

              <input
                type="text"
                name="dutyDays"
                value={formData.dutyDays}
                onChange={handleChange}
                placeholder="e.g. Monday - Friday"
              />

            </div>



            {/* DUTY TYPES */}

            <div className="form-group full-width">

              <label>
                Duty Types
              </label>

              <input
                type="text"
                name="dutyTypes"
                value={formData.dutyTypes}
                onChange={handleChange}
                placeholder={
                  "e.g. Morning Duty, Break Duty, " +
                  "Closing Duty, Gate Duty"
                }
              />

            </div>



            {/* ADDITIONAL INFORMATION */}

            <div className="form-group full-width">

              <label>
                Additional Information
              </label>

              <textarea
                name="additionalInformation"
                value={
                  formData.additionalInformation
                }
                onChange={handleChange}
                placeholder={
                  "Add special requirements, staff " +
                  "availability, restrictions, or other " +
                  "important information..."
                }
                rows="5"
              />

            </div>



            {/* GENERATE BUTTON */}

            <div className="form-actions">

              <button
                type="button"
                className="generate-roster-button"
                onClick={handleGenerate}
                disabled={isGenerating}
              >

                {isGenerating
                  ? "⏳ Generating Roster..."
                  : "✨ Generate Staff Duty Roster"}

              </button>

            </div>

          </div>

        </div>

      )}



      {/* =====================================
          GENERATED ROSTER
      ====================================== */}

      {generatedRoster && (

        <div className="staff-roster-result-container">


          {/* CONTROLS */}

          <div className="staff-roster-controls">

            <button
              className="new-roster-button"
              onClick={handleNewRoster}
            >
              + Create Another Roster
            </button>


            <button
              className="print-roster-button"
              onClick={handlePrint}
            >
              🖨️ Print/Download Roster
            </button>

          </div>



          {/* ROSTER DOCUMENT */}

          <div className="staff-roster-document">


            <div className="staff-roster-document-header">

              <h1>

                {generatedRoster.school_name ||
                  formData.schoolName ||
                  "School Staff Duty Roster"}

              </h1>


              <h2>

                {generatedRoster.title ||
                  "Staff Duty Roster"}

              </h2>


              {generatedRoster.duty_period && (

                <p>

                  <strong>
                    Duty Period:
                  </strong>{" "}

                  {generatedRoster.duty_period}

                </p>

              )}


              {generatedRoster.summary && (

                <p className="roster-summary">

                  {generatedRoster.summary}

                </p>

              )}

            </div>



            {/* ROSTER TABLE */}

            <div className="staff-roster-table-wrapper">

              <table className="staff-roster-table">

                <thead>

                  <tr>

                    <th>
                      Date
                    </th>

                    <th>
                      Day
                    </th>

                    <th>
                      Duty
                    </th>

                    <th>
                      Staff Member
                    </th>

                    <th>
                      Responsibilities
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {Array.isArray(
                    generatedRoster.duties
                  ) &&

                    generatedRoster.duties.map(
                      (duty, index) => (

                        <tr key={index}>

                          <td>
                            {duty.date}
                          </td>

                          <td>
                            {duty.day}
                          </td>

                          <td>
                            {duty.duty_type}
                          </td>

                          <td className="staff-name-cell">
                            {duty.staff}
                          </td>

                        </tr>

                      )
                    )}

                </tbody>

              </table>

            </div>



            {/* NOTES */}

            {Array.isArray(
              generatedRoster.notes
            ) &&
              generatedRoster.notes.length > 0 && (

                <div className="roster-notes">

                  <h3>
                    Important Notes
                  </h3>


                  <ul>

                    {generatedRoster.notes.map(
                      (note, index) => (

                        <li key={index}>
                          {note}
                        </li>

                      )
                    )}

                  </ul>

                </div>

              )}



            {/* SIGNATURES */}

            <div className="roster-signatures">

              <div>

                <span></span>

                <p>
                  Headteacher / School Manager
                </p>

              </div>


              <div>

                <span></span>

                <p>
                  Date
                </p>

              </div>

            </div>
            {/* COPYRIGHT */}

            <div className="roster-copyright">
  © 2026 Ezra Yalley. EduLead AI. All rights reserved.
            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default StaffDutyRosters;