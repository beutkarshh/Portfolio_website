/* =========================================================
   Contact → Google Form (shared by UtkarshOS and classic view)

   Setup (5 minutes):
   1. Create a Google Form with 3 "Short answer"/"Paragraph" questions: Name, Email, Message.
   2. In the Form: ⋮ menu → "Get pre-filled link" → type test values → "Get link" → copy it.
      It looks like:
      https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.111=test&entry.222=test&entry.333=test
   3. Paste FORM_ID and the three entry numbers below.
   Responses appear in the Form's "Responses" tab (link it to a Google Sheet,
   and turn on email notifications under Responses → ⋮ → "Get email notifications").
   ========================================================= */

const GOOGLE_FORM = {
  formId: '',                // e.g. '1FAIpQLSd...'
  fields: {
    name: 'entry.0000000000',
    email: 'entry.0000000000',
    message: 'entry.0000000000',
  },
};
const CONTACT_EMAIL = 'utkarshwaghmare2004@gmail.com';

/**
 * Sends {name, email, message}. Resolves 'sent' (Google Form) or 'mailto' (fallback).
 * Google Forms doesn't allow reading the response cross-origin, so a network
 * failure is the only error we can detect.
 */
async function submitContact({ name, email, message }) {
  if (!GOOGLE_FORM.formId) {
    const body = encodeURIComponent(`${message}\n\n${name} · ${email}`);
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${body}`;
    return 'mailto';
  }
  const data = new URLSearchParams();
  data.append(GOOGLE_FORM.fields.name, name);
  data.append(GOOGLE_FORM.fields.email, email);
  data.append(GOOGLE_FORM.fields.message, message);
  await fetch(`https://docs.google.com/forms/d/e/${GOOGLE_FORM.formId}/formResponse`, {
    method: 'POST',
    mode: 'no-cors',
    body: data,
  });
  return 'sent';
}
