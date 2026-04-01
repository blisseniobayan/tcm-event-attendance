/**
 * ═══════════════════════════════════════════════════════════════════════════
 * TCM EVENT ATTENDANCE TRACKER — Google Apps Script
 * The Career Multiverse | Bliss Eniobayan
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * SETUP:
 *  1. Open Google Sheets → Extensions → Apps Script
 *  2. Paste this entire file, replacing any existing code
 *  3. Save (Ctrl+S or Cmd+S)
 *  4. Click Deploy → New Deployment
 *  5. Type: Web App | Execute as: Me | Who can access: Anyone
 *  6. Deploy → Authorise → Copy the Web App URL
 *  7. Paste that URL into APPS_SCRIPT_URL in src/App.jsx
 *
 * SHEET STRUCTURE (auto-created):
 *  Column A — ID
 *  Column B — Timestamp
 *  Column C — Full Name
 *  Column D — Email
 *  Column E — Event Name
 *  Column F — Date Attended
 *  Column G — Reflection
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ── CONSTANTS ───────────────────────────────────────────────────────────────
var SHEET_NAME   = "Attendance";
var ADMIN_KEY    = "TCMGlobal2620!"; // Must match ADMIN_PASSWORD in App.jsx
var HEADERS      = ["ID", "Timestamp", "Full Name", "Email", "Event Name", "Date Attended", "Reflection"];

// ── HELPERS ─────────────────────────────────────────────────────────────────
function getOrCreateSheet() {
  var ss    = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);

    // Style the header row
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0D1B2A");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setFontFamily("Arial");

    // Freeze header row
    sheet.setFrozenRows(1);

    // Set column widths
    sheet.setColumnWidth(1, 160);  // ID
    sheet.setColumnWidth(2, 180);  // Timestamp
    sheet.setColumnWidth(3, 180);  // Full Name
    sheet.setColumnWidth(4, 220);  // Email
    sheet.setColumnWidth(5, 280);  // Event Name
    sheet.setColumnWidth(6, 130);  // Date Attended
    sheet.setColumnWidth(7, 400);  // Reflection
  }

  return sheet;
}

function corsHeaders() {
  return ContentService
    .createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── doPost — SUBMIT ATTENDANCE RECORD ───────────────────────────────────────
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Basic validation
    if (!data.fullName || !data.email || !data.eventName) {
      return jsonResponse({ success: false, error: "Missing required fields: fullName, email, eventName" });
    }

    var sheet = getOrCreateSheet();

    sheet.appendRow([
      data.id           || ("tcm-" + Date.now()),
      data.timestamp    || new Date().toISOString(),
      (data.fullName    || "").trim(),
      (data.email       || "").trim().toLowerCase(),
      (data.eventName   || "").trim(),
      (data.dateAttended || ""),
      (data.reflection  || "").trim(),
    ]);

    // Alternate row colouring for readability
    var lastRow   = sheet.getLastRow();
    var rowRange  = sheet.getRange(lastRow, 1, 1, HEADERS.length);
    if (lastRow % 2 === 0) {
      rowRange.setBackground("#FFF8F0");
    } else {
      rowRange.setBackground("#FFFFFF");
    }

    return jsonResponse({ success: true, message: "Attendance recorded successfully." });

  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}

// ── doGet — FETCH ALL RECORDS (admin only) ──────────────────────────────────
function doGet(e) {
  try {
    var key = e.parameter.key;

    if (!key || key !== ADMIN_KEY) {
      return jsonResponse({ success: false, error: "Unauthorised. Invalid or missing admin key." });
    }

    var sheet = getOrCreateSheet();
    var rows  = sheet.getDataRange().getValues();

    if (rows.length <= 1) {
      // Only headers — no data yet
      return jsonResponse({ success: true, records: [] });
    }

    var headers = rows[0];
    var records = rows.slice(1).map(function(row) {
      var obj = {};
      headers.forEach(function(header, i) {
        obj[header] = row[i] !== undefined && row[i] !== null ? String(row[i]) : "";
      });
      return obj;
    });

    return jsonResponse({ success: true, records: records, total: records.length });

  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}

// ── OPTIONAL: Manual test function ──────────────────────────────────────────
// Run this in the Apps Script editor to verify the sheet is created correctly.
function testSetup() {
  var sheet = getOrCreateSheet();
  Logger.log("Sheet name: " + sheet.getName());
  Logger.log("Last row: "   + sheet.getLastRow());
  Logger.log("Headers: "    + sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]);
}
