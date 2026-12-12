import "server-only";

// Sends one plain-text email through Resend's HTTP API.
// Without RESEND_API_KEY during development, the email is printed in the terminal instead,
// so you can click the link while testing.
const RESEND_ENDPOINT = "https://api.resend.com/emails";

export async function sendMail({ to, subject, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Email is not configured (RESEND_API_KEY is missing).");
    }
    console.log(`\n[mail, development only]\nTo: ${to}\nSubject: ${subject}\n${text}\n`);
    return;
  }

  const from = process.env.MAIL_FROM || "Ajrak Impex <onboarding@resend.dev>";
  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, text }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || `Resend request failed (${res.status})`);
  }
}
