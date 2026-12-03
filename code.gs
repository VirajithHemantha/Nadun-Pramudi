/**
 * Google Apps Script Web App: Wedding RSVP + Wishes
 *
 * Spreadsheet:
 * https://docs.google.com/spreadsheets/d/16fScnXk8AfS4MrdZtrTAo4DqTUMgvg3GIhoCLOoamkA/edit
 *
 * Sheets (created automatically on first submission, with a header row):
 * - rsvp : Timestamp | Name | Attendance | Invited As
 * - wish : Timestamp | Name | Message | Invited As
 *
 * Deploy: Deploy > New deployment > Web app
 *   Execute as: Me
 *   Who has access: Anyone
 */

const SPREADSHEET_ID = "16fScnXk8AfS4MrdZtrTAo4DqTUMgvg3GIhoCLOoamkA";
const RSVP_SHEET_NAME = "rsvp";
const WISH_SHEET_NAME = "wish";
const RSVP_HEADERS = ["Timestamp", "Name", "Attendance", "Invited As"];
const WISH_HEADERS = ["Timestamp", "Name", "Message", "Invited As"];
const MAX_NAME_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 1000;

function doPost(e) {
  return handleRequest_(e);
}

function doGet(e) {
  // Opening the web app URL in a browser shows this: handy to confirm the deployment works.
  if (!e || !e.parameter || !e.parameter.action) {
    return jsonResponse_({ ok: true, message: "Wedding RSVP service is running" });
  }
  return handleRequest_(e);
}

function handleRequest_(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // avoid two guests writing the same row at once

    const params = parseParams_(e);
    const action = String(params.action || "").trim().toLowerCase();

    if (action === "rsvp") return jsonResponse_(saveRsvp_(params));
    if (action === "wish") return jsonResponse_(saveWish_(params));

    return jsonResponse_({ ok: false, message: action ? "Invalid action" : "Missing action" });
  } catch (error) {
    return jsonResponse_({
      ok: false,
      message: error && error.message ? error.message : "Unexpected error",
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {}
  }
}

function saveRsvp_(params) {
  const name = clean_(params.name, MAX_NAME_LENGTH);
  const guests = String(params.guests || "").trim();
  const invitedAs = clean_(params.invitedAs, MAX_NAME_LENGTH);

  if (!name) return { ok: false, message: "Name is required" };

  // The website sends guests = "1" for attending, "0" for declining
  const attendance = guests === "0" ? "Not Attending" : "Attending";

  const sheet = getSheet_(RSVP_SHEET_NAME, RSVP_HEADERS);
  sheet.appendRow([new Date(), name, attendance, invitedAs]);

  return { ok: true, message: "RSVP saved" };
}

function saveWish_(params) {
  const name = clean_(params.name, MAX_NAME_LENGTH);
  const message = clean_(params.message, MAX_MESSAGE_LENGTH);
  const invitedAs = clean_(params.invitedAs, MAX_NAME_LENGTH);

  if (!name || !message) return { ok: false, message: "Name and message are required" };

  const sheet = getSheet_(WISH_SHEET_NAME, WISH_HEADERS);
  sheet.appendRow([new Date(), name, message, invitedAs]);

  return { ok: true, message: "Wish saved" };
}

function getSheet_(sheetName, headers) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) sheet = spreadsheet.insertSheet(sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * Trims, limits length, and neutralises spreadsheet formulas
 * (a value starting with = + - @ would otherwise run as a formula).
 */
function clean_(value, maxLength) {
  let s = String(value == null ? "" : value).trim().slice(0, maxLength);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function parseParams_(e) {
  const params = Object.assign({}, (e && e.parameter) || {});

  const contents = e && e.postData && e.postData.contents ? String(e.postData.contents).trim() : "";
  if (!contents) return params;

  if (contents.charAt(0) === "{") {
    return Object.assign(params, JSON.parse(contents));
  }

  return Object.assign(params, parseFormEncoded_(contents));
}

function parseFormEncoded_(raw) {
  const result = {};
  const pairs = String(raw || "").split("&");

  for (let i = 0; i < pairs.length; i++) {
    if (!pairs[i]) continue;
    const parts = pairs[i].split("=");
    const key = decodeURIComponent((parts[0] || "").replace(/\+/g, " "));
    const value = decodeURIComponent((parts.slice(1).join("=") || "").replace(/\+/g, " "));
    if (key) result[key] = value;
  }

  return result;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
