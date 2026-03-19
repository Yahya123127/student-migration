import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendMigrationReport = async (report) => {
  const { total, updated, skipped, failed, duration, errors } = report;

  const ok = failed === 0;
  const status = ok ? '✅ Success' : '⚠️ Completed with errors';

  const errorsHtml = errors.length
    ? `
      <h3 style="color:#E02424;">Errors:</h3>
      <ul>
        ${errors.map((e) => `<li>${e.id}: ${e.message}</li>`).join('')}
      </ul>
    `
    : '<p style="color:#0E9F6E;">No errors</p>';

  try {
    console.log('[Email] Preparing transporter...');
    console.log('[Email] EMAIL_HOST =', process.env.EMAIL_HOST);
    console.log('[Email] EMAIL_PORT =', process.env.EMAIL_PORT);
    console.log('[Email] EMAIL_USER =', process.env.EMAIL_USER);
    console.log('[Email] EMAIL_TO =', process.env.EMAIL_TO);
    console.log('[Email] Verifying transporter...');

    await transporter.verify();
    console.log('[Email] Transporter verified successfully');

    console.log('[Email] Sending email...');

    const info = await transporter.sendMail({
      from: `'Migration Bot' <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: `${ok ? '✅' : '⚠️'} Migration Report — ${status}`,
      html: `
        <div style="font-family:Arial, sans-serif; max-width:600px; margin:auto;">
          <div style="background:#1A56DB; padding:20px; border-radius:8px 8px 0 0;">
            <h2 style="color:white; margin:0;">MongoDB Migration Report</h2>
            <p style="color:#BFDBFE;">${new Date().toLocaleString()}</p>
          </div>

          <div style="background:#f9fafb; padding:20px; border:1px solid #e5e7eb;">
            <p><strong>Status:</strong> ${status}</p>
            <p><strong>Total documents:</strong> ${total}</p>
            <p style="color:#0E9F6E;"><strong>Updated:</strong> ${updated}</p>
            <p style="color:#6b7280;"><strong>Skipped:</strong> ${skipped}</p>
            <p style="color:${failed > 0 ? '#E02424' : '#6b7280'};">
              <strong>Failed:</strong> ${failed}
            </p>
            <p><strong>Duration:</strong> ${duration}</p>
            ${errorsHtml}
          </div>
        </div>
      `
    });

    console.log('[Email] Report sent to:', process.env.EMAIL_TO);
    console.log('[Email] Message ID:', info.messageId);
  } catch (error) {
    console.error('[Email] Failed to send email:', error.message);
    throw error;
  }
};

export { sendMigrationReport };
