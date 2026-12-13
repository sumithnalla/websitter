// Google Apps Script code to handle form submissions and send email notifications.
// How to deploy:
// 1. Go to https://script.google.com
// 2. Click "New Project"
// 3. Paste this code into the editor (replace default code)
// 4. Click "Deploy" -> "New deployment"
// 5. Select type "Web app"
// 6. Set Description: "Websitter Contact Form Handler"
// 7. Set "Execute as": "Me (your-gmail-account)"
// 8. Set "Who has access": "Anyone"
// 9. Click "Deploy", authorize the permissions, and copy the "Web app URL".
// 10. Paste the URL in your frontend's ContactSection.tsx component!

function doPost(e) {
  var recipientEmail = "websitter.in@gmail.com";
  
  try {
    // Parse incoming post data
    var data = JSON.parse(e.postData.contents);
    
    var name = data.name || "N/A";
    var email = data.email || "N/A";
    var phone = data.phone || "N/A";
    var message = data.message || "N/A";
    var service = data.service || "General enquiry";
    
    // Prepare Email Content
    var subject = "New Project Inquiry from " + name;
    
    var htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #111; border-bottom: 2px solid #ccff00; padding-bottom: 10px; margin-top: 0;">New Websitter Enquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 10px 0; font-weight: bold; width: 120px; border-bottom: 1px solid #f5f5f5;">Name:</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5;">Email:</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5;">Service:</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${service}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5;">Phone No:</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; vertical-align: top;">Message:</td>
            <td style="padding: 10px 0; white-space: pre-wrap;">${message}</td>
          </tr>
        </table>
        <div style="margin-top: 30px; font-size: 12px; color: #888; text-align: center; border-top: 1px solid #eee; padding-top: 15px;">
          Received from Websitter Contact Form
        </div>
      </div>
    `;
    
    // Send Email
    MailApp.sendEmail({
      to: recipientEmail,
      subject: subject,
      htmlBody: htmlBody,
      replyTo: email
    });
    
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      message: "Enquiry sent successfully!" 
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
