/**
 * RSVP → Google Sheet
 * ───────────────────
 * Receives RSVPs from the invitation site and appends them as rows.
 * Setup steps are in README.md → "RSVP to Google Sheets".
 */

const SHEET_NAME = 'RSVPs'

/** Optional: put your email here to get a mail for every RSVP ('' = off) */
const NOTIFY_EMAIL = ''

const HEADERS = ['Received', 'Name', 'Phone', 'Attending', 'Events', 'Guests', 'Side', 'Note', 'Language']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000) // two guests submitting at once won't overwrite each other
  try {
    const data = JSON.parse(e.postData.contents)
    const sheet = getSheet_()
    const row = [
      new Date(),
      clean_(data.name),
      clean_(data.phone),
      clean_(data.attending),
      clean_(data.events),
      Number(data.guests) || 0,
      clean_(data.side),
      clean_(data.note),
      clean_(data.language),
    ]
    sheet.appendRow(row)

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'New RSVP: ' + row[1],
        HEADERS.map(function (h, i) {
          return h + ': ' + row[i]
        }).join('\n'),
      )
    }
    return json_({ ok: true })
  } catch (err) {
    return json_({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

/** Visiting the web-app URL in a browser shows this — handy to check the deployment */
function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live ✓')
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f5ead3')
    sheet.setFrozenRows(1)
  }
  return sheet
}

/**
 * Trim, cap length, and stop spreadsheet formula injection:
 * values starting with = + - @ are stored as plain text (e.g. "+91 98765…").
 */
function clean_(value) {
  const s = String(value == null ? '' : value).trim().slice(0, 1000)
  return /^[=+\-@]/.test(s) ? "'" + s : s
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
