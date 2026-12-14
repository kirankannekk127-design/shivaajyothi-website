// ============================================================
//  కొత్త Lead వచ్చినప్పుడు మీకు Email పంపే function (Resend)
//  ⚠️ API key ఇక్కడ పెట్టకండి! Vercel → Settings → Environment Variables లో పెట్టండి:
//     RESEND_API_KEY = re_xxxxxxxx   (Resend నుండి)
//     OWNER_EMAIL    = మీరు Resend లో sign up చేసిన email
// ============================================================

// Supabase (public URL + publishable key — ఇవి రహస్యం కాదు, config.js లో కూడా ఉన్నాయి)
const SB_URL = process.env.SUPABASE_URL || "https://qxakxsslsyyhrsfopdrn.supabase.co";
const SB_KEY = process.env.SUPABASE_ANON_KEY || "sb_publishable_VJmjX64GrpmPH7MFjR25HA_Lp72-aqR";

const clip = (v, n) => String(v == null ? "" : v).slice(0, n).trim();
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.status(405).json({ ok: false, error: "POST only" }); return; }

  const KEY = process.env.RESEND_API_KEY, TO = process.env.OWNER_EMAIL;
  const FROM = process.env.FROM_EMAIL || "Shivaajyothi Website <onboarding@resend.dev>";
  if (!KEY || !TO) { res.status(500).json({ ok: false, error: "RESEND_API_KEY / OWNER_EMAIL not set in Vercel" }); return; }

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  const phone = clip(b.phone, 20);
  if (!/^[0-9+ \-]{10,15}$/.test(phone)) { res.status(400).json({ ok: false, error: "invalid phone" }); return; }

  // 🔐 Security: database లో ఇప్పుడే (3 నిమిషాల్లో) save అయిన lead కి మాత్రమే, ఒక్కసారి మాత్రమే email.
  //    Email లో వివరాలు database నుంచే తీసుకుంటాం — బయటి వాళ్ళు ఏదో రాసి పంపలేరు.
  let d;
  try {
    const q = await fetch(SB_URL + "/rest/v1/rpc/claim_lead_notification", {
      method: "POST",
      headers: { apikey: SB_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_phone: phone })
    });
    d = q.ok ? await q.json() : null;
  } catch (e) { d = null; }
  if (!d || !d.name) { res.status(404).json({ ok: false, error: "no new lead" }); return; }
  const lead = {
    name: clip(d.name, 80), email: clip(d.email, 120), phone: clip(d.phone, 20), business: clip(d.business, 120),
    service: clip(d.service, 120), message: clip(d.message, 1000)
  };

  const digits = lead.phone.replace(/\D/g, ""), full = (digits.length === 10 ? "91" : "") + digits;
  const host = req.headers["x-forwarded-host"] || req.headers.host || "shivaajyothi-website.vercel.app";
  const row = (k, v) => v ? `<tr><td style="padding:8px 12px;color:#6D3B55;white-space:nowrap">${k}</td><td style="padding:8px 12px;color:#4A0E2E;font-weight:600">${esc(v)}</td></tr>` : "";

  const html = `
  <div style="font-family:Arial,sans-serif;background:#FFF0F5;padding:24px">
    <div style="max-width:520px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(136,14,79,.15)">
      <div style="background:linear-gradient(135deg,#880E4F,#C2185B,#EC407A);color:#fff;padding:22px 24px">
        <div style="font-size:13px;opacity:.9">Shivaajyothi.Ai Website</div>
        <div style="font-size:22px;font-weight:700;margin-top:4px">🆕 కొత్త Lead వచ్చింది!</div>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:15px;margin:10px 0">
        ${row("👤 పేరు", lead.name)}${row("✉️ Email", lead.email)}${row("📞 Phone", lead.phone)}${row("🏪 Business", lead.business)}
        ${row("💼 Service", lead.service)}${row("💬 Message", lead.message)}
      </table>
      <div style="padding:6px 24px 24px">
        <a href="https://wa.me/${full}" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:12px 20px;border-radius:30px;font-weight:700;margin:4px 6px 4px 0">💬 WhatsApp చేయండి</a>
        <a href="tel:+${full}" style="display:inline-block;background:#fff;color:#AD1457;border:2px solid #F48FB1;text-decoration:none;padding:10px 20px;border-radius:30px;font-weight:700;margin:4px 6px 4px 0">📞 Call చేయండి</a>
        <p style="font-size:13px;color:#6D3B55;margin-top:16px">Call చేశాక Admin Panel లో ఈ lead ని <b>Closed</b> గా మార్చండి:<br>
        <a href="https://${esc(String(host))}/admin.html" style="color:#C2185B">Admin Panel తెరవండి →</a></p>
      </div>
    </div>
  </div>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [TO], subject: "🆕 కొత్త Lead: " + lead.name + (lead.business ? " (" + lead.business + ")" : ""), html })
    });
    if (!r.ok) { const t = await r.text(); res.status(502).json({ ok: false, error: "resend " + r.status + ": " + t.slice(0, 200) }); return; }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e).slice(0, 200) });
  }
};
