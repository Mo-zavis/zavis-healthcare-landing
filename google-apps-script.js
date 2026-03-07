/**
 * Google Apps Script — Deploy as Web App
 *
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1igFxV0weIKomjbHxumm03StYs51mgB8E21tDWLdIvPI/edit
 * 2. Go to Extensions > Apps Script
 * 3. Delete any existing code and paste this entire file
 * 4. Click Deploy > New deployment
 * 5. Select type: "Web app"
 * 6. Set "Execute as": Me
 * 7. Set "Who has access": Anyone
 * 8. Click Deploy and authorize when prompted
 * 9. Copy the Web App URL and paste it into your .env file as VITE_GOOGLE_SCRIPT_URL
 *
 * Sheet columns: A=Date, B=name, C=email, D=team, E=phone, F=company, G=website
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Handle both JSON body and form-encoded payload
    var data;
    if (e.parameter && e.parameter.payload) {
      data = JSON.parse(e.parameter.payload);
    } else {
      data = JSON.parse(e.postData.contents);
    }

    // Format date as M/D/YYYY to match existing entries
    var now = new Date();
    var date = (now.getMonth() + 1) + "/" + now.getDate() + "/" + now.getFullYear();

    // Append row: Date, name, email, team, phone, company, website
    sheet.appendRow([
      date,
      data.name || "",
      data.email || "",
      data.team || "",
      data.phone || "",
      data.company || "",
      data.website || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "Zavis demo form endpoint is live." }))
    .setMimeType(ContentService.MimeType.JSON);
}
