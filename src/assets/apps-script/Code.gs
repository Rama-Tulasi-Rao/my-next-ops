/**
 * My Next Ops — Contact form endpoint (Google Apps Script Web App)
 * -----------------------------------------------------------------
 * Receives contact enquiries from the website, appends each one as a
 * row in a Google Sheet, and emails a notification to your inbox.
 *
 * Setup instructions are in SETUP.md (same folder).
 *
 * After deploying, copy the Web App URL into:
 *   src/app/core/app-config.ts  ->  contactEndpoint
 */

// ==== CONFIG — edit these two values =============================
var NOTIFY_EMAIL = 'hello@mynextops.com'; // where enquiry alerts are sent
var SHEET_NAME = 'Enquiries';             // tab name inside your Sheet
// ================================================================

var HEADERS = [
  'Timestamp',
  'Name',
  'Company',
  'Email',
  'Phone',
  'Country',
  'Service',
  'Message',
  'Source',
];

function doPost(e) {
  try {
    var data = parseBody(e);

    appendRow_(data);
    sendNotification_(data);

    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  }
}

// Simple GET so you can confirm the deployment is live in a browser.
function doGet() {
  return json_({ result: 'ok', service: 'My Next Ops contact endpoint' });
}

function parseBody(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (ignore) {
      // fall through to form params
    }
  }
  return (e && e.parameter) || {};
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function appendRow_(d) {
  var sheet = getSheet_();
  sheet.appendRow([
    d.submittedAt || new Date().toISOString(),
    d.name || '',
    d.company || '',
    d.email || '',
    d.phone || '',
    d.country || '',
    d.service || '',
    d.message || '',
    d.source || 'website',
  ]);
}

function sendNotification_(d) {
  var subject = 'New enquiry — ' + (d.name || 'Unknown') + (d.company ? ' (' + d.company + ')' : '');
  var body =
    'New contact enquiry from the My Next Ops website:\n\n' +
    'Name:     ' + (d.name || '') + '\n' +
    'Company:  ' + (d.company || '') + '\n' +
    'Email:    ' + (d.email || '') + '\n' +
    'Phone:    ' + (d.phone || '') + '\n' +
    'Country:  ' + (d.country || '') + '\n' +
    'Service:  ' + (d.service || '') + '\n\n' +
    'Message:\n' + (d.message || '') + '\n';

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: subject,
    body: body,
    replyTo: d.email || NOTIFY_EMAIL,
  });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
