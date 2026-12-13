// Google Apps Script endpoint for the Websitter contact form.
// Deploy as a Web app that executes as the owner and accepts requests from anyone.

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function doPost(e) {
  var recipientEmail = "websitter.in@gmail.com";

  try {
    var data = JSON.parse(e.postData.contents);
    var name = String(data.name || "N/A").slice(0, 120);
    var email = String(data.email || "N/A").slice(0, 254);
    var phone = String(data.phone || "N/A").slice(0, 40);
    var message = String(data.message || "N/A").slice(0, 10000);
    var service = String(data.service || "General enquiry").slice(0, 200);
    var sourcePage = String(data.source_page || "Unknown").slice(0, 500);

    var safeName = escapeHtml(name);
    var safeEmail = escapeHtml(email);
    var safePhone = escapeHtml(phone);
    var safeMessage = escapeHtml(message);
    var safeService = escapeHtml(service);
    var safeSourcePage = escapeHtml(sourcePage);
    var subjectName = name.replace(/[\r\n]+/g, " ").slice(0, 80);

    var htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #111; border-bottom: 2px solid #ccff00; padding-bottom: 10px; margin-top: 0;">New Websitter Enquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr><td style="padding: 10px 0; font-weight: bold; width: 120px; border-bottom: 1px solid #f5f5f5;">Name:</td><td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${safeName}</td></tr>
          <tr><td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5;">Email:</td><td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${safeEmail}</td></tr>
          <tr><td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5;">Service:</td><td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${safeService}</td></tr>
          <tr><td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5;">Phone No:</td><td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${safePhone}</td></tr>
          <tr><td style="padding: 10px 0; font-weight: bold; vertical-align: top;">Message:</td><td style="padding: 10px 0; white-space: pre-wrap;">${safeMessage}</td></tr>
          <tr><td style="padding: 10px 0; font-weight: bold;">Source page:</td><td style="padding: 10px 0;">${safeSourcePage}</td></tr>
        </table>
        <div style="margin-top: 30px; font-size: 12px; color: #888; text-align: center; border-top: 1px solid #eee; padding-top: 15px;">Received from Websitter Contact Form</div>
      </div>
    `;

    var options = {
      to: recipientEmail,
      subject: "New Project Inquiry from " + subjectName,
      htmlBody: htmlBody
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) options.replyTo = email;
    MailApp.sendEmail(options);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Enquiry sent successfully!"
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "Unable to process enquiry."
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
