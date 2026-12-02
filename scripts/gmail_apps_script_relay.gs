/**
 * ORION FLUX — Free Port-443 Gmail HTTPS Relay (Google Apps Script)
 * Deploy on https://script.google.com -> Deploy -> New deployment -> Web app -> Who has access: Anyone
 * Then paste the generated /exec URL into ORION FLUX Settings -> GMAIL_HTTPS_RELAY_URL
 */
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'ORION FLUX Gmail HTTPS Relay', status: 'ONLINE' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    GmailApp.sendEmail(data.to, data.subject, data.text || '', {
      htmlBody: data.html || undefined,
      name: data.fromName || 'Vikas Singh | ORION FLUX'
    });
    return ContentService.createTextOutput(
      JSON.stringify({ success: true, messageId: 'gas-' + Date.now() })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
