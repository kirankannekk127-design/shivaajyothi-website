// ============================================================
//  Contact form submit అయినప్పుడు 2 emails (Gmail SMTP — nodemailer)
//    1) మీకు (Admin) — కొత్త lead వివరాలు
//    2) Visitor కి — అందమైన "Thank You card"
//
//  ⚠️ Password ఇక్కడ పెట్టకండి! Vercel → Settings → Environment Variables లో:
//     GMAIL_USER         = మీ Gmail (ఉదా: yourname@gmail.com)
//     GMAIL_APP_PASSWORD = Google నుండి తీసిన 16 అక్షరాల App Password
//     OWNER_EMAIL        = (optional) alerts ఏ email కి రావాలి — ఇవ్వకపోతే GMAIL_USER కే
// ============================================================
const nodemailer = require("nodemailer");

// Supabase (public URL + publishable key — ఇవి రహస్యం కాదు, config.js లో కూడా ఉన్నాయి)
const SB_URL = process.env.SUPABASE_URL || "https://qxakxsslsyyhrsfopdrn.supabase.co";
const SB_KEY = process.env.SUPABASE_ANON_KEY || "sb_publishable_VJmjX64GrpmPH7MFjR25HA_Lp72-aqR";
const SITE = process.env.SITE_URL || "https://shivaajyothi-website.vercel.app";

const clip = (v, n) => String(v == null ? "" : v).replace(/[\r\n]+/g, " ").slice(0, n).trim();
const clipML = (v, n) => String(v == null ? "" : v).slice(0, n).trim();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isEmail = s => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) && s.length <= 120;

async function sbRpc(fn, args) {
  const r = await fetch(SB_URL + "/rest/v1/rpc/" + fn, {
    method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify(args)
  });
  if (!r.ok) return null;
  const t = await r.text();
  return t ? JSON.parse(t) : true;
}

async function siteLinks() {
  // WhatsApp / Instagram — Admin panel → Contact లో పెట్టినవి
  const out = { whatsapp: "", instagram: "https://instagram.com/shivaajyothi" };
  try {
    const r = await fetch(SB_URL + "/rest/v1/site_content?select=key,value&key=in.(whatsapp,instagram)", { headers: { apikey: SB_KEY } });
    if (r.ok) (await r.json()).forEach(x => { if (x.value) out[x.key] = String(x.value).trim(); });
  } catch (e) {}
  out.whatsapp = out.whatsapp.replace(/\D/g, "");
  if (!/^https:\/\//.test(out.instagram)) out.instagram = "https://instagram.com/shivaajyothi";
  return out;
}

function ownerHtml(lead) {
  const digits = lead.phone.replace(/\D/g, ""), full = (digits.length === 10 ? "91" : "") + digits;
  const row = (k, v) => v ? `<tr><td style="padding:8px 12px;color:#6D3B55;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:8px 12px;color:#4A0E2E;font-weight:600">${esc(v)}</td></tr>` : "";
  return `
  <div style="font-family:Arial,sans-serif;background:#FFF0F5;padding:24px">
    <div style="max-width:520px;margin:auto;background:#fff;border-radius:18px;overflow:hidden">
      <div style="background:#AD1457;background:linear-gradient(135deg,#880E4F,#C2185B,#EC407A);color:#fff;padding:22px 24px">
        <div style="font-size:13px;opacity:.9">Shivaajyothi.Ai Website</div>
        <div style="font-size:22px;font-weight:700;margin-top:4px">🆕 కొత్త Lead వచ్చింది!</div>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:15px;margin:10px 0">
        ${row("👤 పేరు", lead.name)}${row("✉️ Email", lead.email)}${row("📞 Phone", lead.phone)}
        ${row("🏪 Business", lead.business)}${row("💼 Service", lead.service)}${row("💬 Message", lead.message)}
      </table>
      <div style="padding:6px 24px 24px">
        <a href="https://wa.me/${full}" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:12px 20px;border-radius:30px;font-weight:700;margin:4px 6px 4px 0">💬 WhatsApp చేయండి</a>
        <a href="tel:+${full}" style="display:inline-block;background:#fff;color:#AD1457;border:2px solid #F48FB1;text-decoration:none;padding:10px 20px;border-radius:30px;font-weight:700;margin:4px 6px 4px 0">📞 Call చేయండి</a>
        <p style="font-size:13px;color:#6D3B55;margin-top:16px">Call చేశాక Admin Panel లో ఈ lead ని <b>Closed</b> గా మార్చండి:<br>
        <a href="${SITE}/admin.html" style="color:#C2185B">Admin Panel తెరవండి →</a></p>
      </div>
    </div>
  </div>`;
}

function thankYouHtml(lead, links) {
  const name = esc(lead.name);
  const wa = links.whatsapp
    ? `<a href="https://wa.me/${links.whatsapp}" style="display:inline-block;background:#25D366;color:#ffffff;text-decoration:none;padding:13px 24px;border-radius:30px;font-weight:700;font-size:15px;margin:6px">💬 WhatsApp</a>` : "";
  const ig = `<a href="${esc(links.instagram)}" style="display:inline-block;background:#C2185B;background:linear-gradient(135deg,#F58529,#DD2A7B,#8134AF);color:#ffffff;text-decoration:none;padding:13px 24px;border-radius:30px;font-weight:700;font-size:15px;margin:6px">📸 Instagram</a>`;
  return `
  <div style="margin:0;padding:28px 12px;background:#FCE4EC;font-family:'Noto Sans Telugu','Poppins',Arial,sans-serif">
    <div style="max-width:540px;margin:auto;background:#ffffff;border-radius:26px;overflow:hidden;box-shadow:0 14px 40px rgba(136,14,79,.18)">
      <div style="background:#AD1457;background:linear-gradient(135deg,#880E4F 0%,#C2185B 50%,#EC407A 100%);padding:28px 24px 70px;text-align:center;color:#ffffff">
        <div style="display:inline-block;width:54px;height:54px;line-height:54px;border-radius:50%;background:#ffffff;color:#C2185B;font-weight:800;font-size:20px;font-family:Georgia,serif">SJ</div>
        <div style="font-size:24px;font-weight:700;margin-top:10px;font-family:Georgia,serif;letter-spacing:.5px">Shivaajyothi.Ai</div>
        <div style="font-size:12px;letter-spacing:3px;opacity:.9;margin-top:2px">DIGITAL MARKETER</div>
      </div>
      <div style="text-align:center;margin-top:-58px">
        <img src="${SITE}/assets/shivaajyothi-photo.jpg" width="116" height="116" alt="Shivaajyothi"
             style="width:116px;height:116px;border-radius:50%;border:5px solid #ffffff;object-fit:cover;box-shadow:0 8px 20px rgba(136,14,79,.3)">
      </div>
      <div style="padding:14px 30px 30px;text-align:center">
        <div style="font-size:40px;line-height:1;margin:6px 0">🙏</div>
        <h1 style="margin:6px 0 4px;font-size:26px;color:#AD1457;font-family:Georgia,serif">Thank You!</h1>
        <p style="font-size:18px;color:#4A0E2E;margin:14px 0 6px;line-height:1.6">నమస్తే <b>${name}</b> గారు,</p>
        <p style="font-size:16px;color:#4A0E2E;margin:0 0 6px;line-height:1.7">మీ enquiry మాకు చేరింది. ✅<br>త్వరలో మిమ్మల్ని contact చేస్తాను.</p>
        <div style="height:1px;background:#F8BBD0;margin:18px 40px"></div>
        <p style="font-size:14.5px;color:#6D3B55;margin:0;line-height:1.7">Dear <b>${name}</b>, your enquiry has reached us.<br>I will contact you very soon.</p>
        <div style="background:#FFF0F5;border-radius:16px;padding:14px;margin:22px 0 8px;color:#880E4F;font-size:14px;line-height:1.6">
          🌸 Small Business Women కి Digital Growth<br><b>Create • Brand • Promote • Grow</b>
        </div>
        <div style="margin-top:14px">${wa}${ig}</div>
        <p style="font-size:14px;color:#6D3B55;margin:22px 0 0">With warm regards,<br><b style="color:#AD1457;font-size:16px">Shivaajyothi</b><br>
        <span style="font-size:12px">Digital Marketer · Hanamkonda</span></p>
      </div>
      <div style="background:#4A0E2E;color:#F8BBD0;text-align:center;font-size:11.5px;padding:14px">
        మీరు <a href="${SITE}" style="color:#ffffff">shivaajyothi-website.vercel.app</a> లో form నింపినందుకు ఈ email వచ్చింది.<br>
        మీరు పంపకపోతే ఈ email ని పట్టించుకోకండి.
      </div>
    </div>
  </div>`;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.status(405).json({ ok: false, error: "POST only" }); return; }

  const USER = process.env.GMAIL_USER, PASS = process.env.GMAIL_APP_PASSWORD;
  const OWNER = process.env.OWNER_EMAIL || USER;
  if (!USER || !PASS) { res.status(500).json({ ok: false, error: "GMAIL_USER / GMAIL_APP_PASSWORD not set in Vercel" }); return; }

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  const phone = clip(b.phone, 20);
  if (!/^[0-9+ \-]{10,15}$/.test(phone)) { res.status(400).json({ ok: false, error: "invalid phone" }); return; }

  // 🔐 Security: database లో ఇప్పుడే (3 నిమిషాల్లో) save అయిన lead కి మాత్రమే, ఒక్కసారి మాత్రమే.
  //    Email లో వివరాలు database నుంచే — బయటి వాళ్ళు ఏదో రాసి పంపలేరు.
  let d = null;
  try { d = await sbRpc("claim_lead_notification", { p_phone: phone }); } catch (e) { d = null; }
  if (!d || !d.name) { res.status(404).json({ ok: false, error: "no new lead" }); return; }
  const lead = {
    id: d.id, name: clip(d.name, 80), email: clip(d.email, 120), phone: clip(d.phone, 20),
    business: clip(d.business, 120), service: clip(d.service, 120), message: clipML(d.message, 1000)
  };

  const mailer = nodemailer.createTransport({ service: "gmail", auth: { user: USER, pass: PASS } });
  const result = { ok: true, owner: false, visitor: false };

  // 1) మీకు alert
  try {
    await mailer.sendMail({
      from: `"Shivaajyothi Website" <${USER}>`, to: OWNER,
      replyTo: isEmail(lead.email) ? lead.email : undefined,
      subject: "🆕 కొత్త Lead: " + lead.name + (lead.business ? " (" + lead.business + ")" : ""),
      html: ownerHtml(lead)
    });
    result.owner = true;
  } catch (e) { result.ok = false; result.ownerError = String(e.message || e).slice(0, 200); }

  // 2) Visitor కి Thank-you card
  if (isEmail(lead.email)) {
    try {
      const links = await siteLinks();
      await mailer.sendMail({
        from: `"Shivaajyothi.Ai" <${USER}>`, to: lead.email, replyTo: OWNER,
        subject: "🙏 Thank you " + lead.name + " గారు — Shivaajyothi.Ai",
        html: thankYouHtml(lead, links)
      });
      result.visitor = true;
      try { await sbRpc("mark_lead_thanked", { p_id: lead.id }); } catch (e) {}
    } catch (e) { result.ok = false; result.visitorError = String(e.message || e).slice(0, 200); }
  }

  res.status(result.ok ? 200 : 502).json(result);
};

// Local preview కోసం (website లో వాడరు)
module.exports._thankYouHtml = thankYouHtml;
module.exports._ownerHtml = ownerHtml;
