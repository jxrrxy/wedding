const RSVP_HEADERS = ["Дата ответа", "Имя гостя", "Номер", "Статус", "Guest ID", "Source URL"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  var hasLock = false;
  lock.waitLock(30000);
  hasLock = true;

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    ensureRsvpHeader_(sheet);

    const data = JSON.parse((e.postData && e.postData.contents) || "{}");
    const guestId = String(data.guestId || "").trim();
    const rowValues = [
      data.responseDate || new Date(),
      data.fullName || "",
      String(data.phone || ""),
      data.status || "",
      guestId,
      data.sourceUrl || ""
    ];

    const existingRow = guestId ? findRsvpRowByGuestId_(sheet, guestId) : 0;
    const targetRow = existingRow || sheet.getLastRow() + 1;
    const action = existingRow ? "updated" : "created";

    sheet.getRange(targetRow, 3).setNumberFormat("@");
    sheet.getRange(targetRow, 1, 1, RSVP_HEADERS.length).setValues([rowValues]);

    return createRsvpJsonResponse_({ ok: true, action });
  } catch (error) {
    return createRsvpJsonResponse_({
      ok: false,
      error: error && error.message ? error.message : String(error)
    });
  } finally {
    if (hasLock) {
      lock.releaseLock();
    }
  }
}

function ensureRsvpHeader_(sheet) {
  const headerRange = sheet.getRange(1, 1, 1, RSVP_HEADERS.length);
  headerRange.setValues([RSVP_HEADERS]);
  sheet.getRange("C:C").setNumberFormat("@");
}

function findRsvpRowByGuestId_(sheet, guestId) {
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return 0;
  }

  const guestIds = sheet.getRange(2, 5, lastRow - 1, 1).getValues();

  for (var index = 0; index < guestIds.length; index += 1) {
    if (String(guestIds[index][0] || "").trim() === guestId) {
      return index + 2;
    }
  }

  return 0;
}

function createRsvpJsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
