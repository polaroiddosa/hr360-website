/* HR360 / Humanize HR Academy: every Google Form id, entry id and option text lives here.
   Plain JSON assigned to a window global (tools/build_pages.py and the checks read it too).

   HOW TO CONNECT A FORM
   1. Create the Google Form exactly as described in FORMS-SPEC.md (same questions, order, Required flags, option texts).
   2. formId: the long id in the form's public link, https://docs.google.com/forms/d/e/<formId>/viewform
   3. entry: for each question, the "entry.NNNNNNNN" name (use "Get pre-filled link" in Google Forms to read them).
   4. Replace every value that starts with PLACEHOLDER. While any value still starts with PLACEHOLDER the site does
      NOT pretend to send: it opens a prefilled WhatsApp message instead and says so.

   RULES: "required" here must equal "Required" in the Google Form. The option arrays below are the only place the
   option texts are written; the page renders the dropdowns from them AND posts them, so they always match. */
window.HR360_FORMS = {
  "minSecondsOnPage": 3,
  "options": {
    "services": [
      "Professional Training",
      "Corporate Training",
      "Software Training",
      "Soft Skills Development",
      "Internship Programmes",
      "Career Development",
      "Academic and Research Workshops",
      "Faculty and Student Development",
      "Something else"
    ],
    "courses": [
      "Human Resource Management",
      "HR 360 - Future of Work",
      "HR Analytics and Digital HR",
      "Recruitment and Talent Acquisition",
      "Compensation and Benefits",
      "Business and Management Skills",
      "Payroll Management with Software",
      "Labour Laws and Statutory Compliance"
    ],
    "roles": ["Student", "Graduate", "Working Professional"]
  },
  "forms": {
    "enquiry": {
      "formId": "1FAIpQLSc8sNFBljLnRbdo75NI56pEaioDpq-fSfzKZw3SeakvUwWQMA",
      "submitLabel": "Send enquiry",
      "fields": [
        {"key": "name", "entry": "entry.510136135", "label": "Full name", "type": "text", "required": true, "autocomplete": "name"},
        {"key": "phone", "entry": "entry.139707397", "label": "Phone or WhatsApp number", "type": "tel", "required": true, "autocomplete": "tel"},
        {"key": "email", "entry": "entry.939914416", "label": "Email", "type": "email", "required": false, "autocomplete": "email"},
        {"key": "service", "entry": "entry.118457224", "label": "Service of interest", "type": "select", "optionsFrom": "services", "required": true},
        {"key": "message", "entry": "entry.1833034445", "label": "Message", "type": "textarea", "required": false}
      ]
    },
    "registration": {
      "formId": "1FAIpQLSex7QuQXYs3OQ9yRxTi1Ab_ogiZsK6Z6fg5eBZ8UjsHBBy3Ag",
      "submitLabel": "Register interest",
      "fields": [
        {"key": "name", "entry": "entry.1731412887", "label": "Full name", "type": "text", "required": true, "autocomplete": "name"},
        {"key": "phone", "entry": "entry.46154309", "label": "Phone or WhatsApp number", "type": "tel", "required": true, "autocomplete": "tel"},
        {"key": "email", "entry": "entry.593371219", "label": "Email", "type": "email", "required": true, "autocomplete": "email"},
        {"key": "course", "entry": "entry.395679308", "label": "Course", "type": "select", "optionsFrom": "courses", "required": true},
        {"key": "role", "entry": "entry.3178353", "label": "I am a", "type": "select", "optionsFrom": "roles", "required": true},
        {"key": "message", "entry": "entry.109009061", "label": "Message", "type": "textarea", "required": false}
      ]
    }
  }
};
