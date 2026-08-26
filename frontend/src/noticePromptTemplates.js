export function buildNoticePrompt(formData) {

  return `
Act as an experienced school manager and professional school communicator.

Create a clear, professional, friendly, and engaging school notice using the information below.

NOTICE INFORMATION

Notice Type: ${formData.noticeType}
Intended Audience: ${formData.audience}
Topic / Issue: ${formData.topic}
Date: ${formData.date}
Time: ${formData.time}
Location: ${formData.location}
Communication Tone: ${formData.tone}

Additional Information:
${formData.additionalInformation || "None provided."}


IMPORTANT INSTRUCTIONS

1. Write the notice specifically for the intended audience.
2. Use clear and appropriate language.
3. Make the notice professional but easy to understand.
4. Include all relevant information provided.
5. Do not invent dates, times, locations, names, or other important information.
6. If a piece of information was not provided, do not invent it.
7. Make the notice suitable for use by a real school.
8. Return ONLY valid JSON.
9. Do not use Markdown.
10. Do not put the JSON inside code blocks.


RETURN THE NOTICE USING EXACTLY THIS STRUCTURE:

{
  "title": "A suitable title for the school notice",

  "notice_type": "${formData.noticeType}",

  "audience": "${formData.audience}",

  "date": "${formData.date}",

  "time": "${formData.time}",

  "location": "${formData.location}",

  "body": "Write the complete professional school notice here.",

  "closing": "A suitable professional closing message."
}


CRITICAL REQUIREMENTS

- The response MUST be valid JSON.
- Use exactly the property names specified above.
- Do not add any explanation before or after the JSON.
- Do not use Markdown.
`;
}