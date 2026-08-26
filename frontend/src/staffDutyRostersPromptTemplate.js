export function buildStaffDutyRosterPrompt(formData) {
  return `
You are EduLead AI, an intelligent school management assistant.

Create a fair, practical, and well-organized staff duty roster based on the information provided below.

STAFF DUTY INFORMATION

School Name:
${formData.schoolName}

Number of Staff:
${formData.numberOfStaff}

Staff Names:
${formData.staffNames}

Duty Period:
${formData.dutyPeriod}

Start Date:
${formData.startDate}

End Date:
${formData.endDate}

Duty Days:
${formData.dutyDays}

Duty Types:
${formData.dutyTypes}

Additional Information:
${formData.additionalInformation}


ROSTER REQUIREMENTS

1. Distribute duties as fairly as possible among all staff members.

2. Avoid assigning the same staff member to multiple duties on the same day unless absolutely necessary.

3. Distribute responsibilities as evenly as possible.

4. Ensure that every duty period has an assigned staff member.

5. Use clear dates and days of the week.

6. Incorporate the specified duty types.

7. Consider all special requirements provided by the school administrator.

8. Do not invent staff names.

9. Do not omit any staff member unless the administrator specifically indicates that the staff member is unavailable.

10. Make the roster professional and suitable for printing.

11. Include brief responsibilities for each duty.

12. Keep the roster easy for teachers and administrators to understand.


IMPORTANT OUTPUT FORMAT

Return ONLY valid JSON.

Do not use Markdown.

Use exactly this structure:

{
  "title": "Staff Duty Roster",
  "school_name": "School name",
  "duty_period": "Duty period",
  "summary": "Short description of the roster",
  "duties": [
    {
      "date": "Date",
      "day": "Day",
      "duty_type": "Duty type",
      "staff": "Staff name",
      "responsibilities": "Brief description of responsibilities"
    }
  ],
  "notes": [
    "Important note about duty arrangements"
  ]
}

Every duty entry MUST contain:

- date
- day
- duty_type
- staff
- responsibilities

Return valid JSON only.
`;
}