/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — NHẬN THÔNG TIN ĐĂNG KÝ TỪ LANDING PAGE CÔ LOAN DẠY TOÁN
 * ============================================================================
 * Hướng dẫn cài đặt (60 giây):
 * 1. Mở Google Sheet mới (đặt tên: "Danh sách đăng ký - Cô Loan Dạy Toán").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code mặc định, dán toàn bộ file này vào và bấm Lưu (Ctrl+S).
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment)
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Copy URL dạng https://script.google.com/macros/s/.../exec
 *    và dán vào biến `googleSheetWebhookUrl` trong file `public/script.js`.
 */

const SHEET_NAME = "DangKy";
const NOTIFY_EMAIL = ""; // Tùy chọn: điền "dtaloan19@gmail.com" nếu muốn nhận email báo ngay khi có khách đăng ký

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    const headers = [
      "Thời gian đăng ký",
      "Đối tượng",
      "Họ và tên",
      "Số điện thoại / Zalo",
      "Chương trình quan tâm",
      "Ghi chú",
      "Nguồn form",
      "Trạng thái xử lý",
    ];
    sheet.appendRow(headers);
    sheet
      .getRange(1, 1, 1, headers.length)
      .setFontWeight("bold")
      .setBackground("#294563")
      .setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, headers.length, 180);
  }
  return sheet;
}

function doPost(e) {
  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const sheet = getOrCreateSheet_();
    const submittedAt =
      data.submittedAt ||
      Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");

    // Thêm dấu nháy đơn trước SĐT để Google Sheets giữ nguyên số 0 ở đầu (VD: 0909133828)
    const rawPhone = String(data.phone || "").trim();
    const safePhone = rawPhone ? "'" + rawPhone : "";

    sheet.appendRow([
      submittedAt,
      data.role || "Học sinh / Phụ huynh",
      data.name || "",
      safePhone,
      data.course || "",
      data.note || "",
      data.sourceForm || "",
      "Chờ liên hệ (24h)",
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "[Cô Loan Dạy Toán] Đăng ký mới: " + (data.name || "Khách hàng"),
        body:
          "Có học sinh/phụ huynh vừa đăng ký nhận tài liệu:\n\n" +
          "- Họ tên: " + (data.name || "") + "\n" +
          "- SĐT / Zalo: " + rawPhone + "\n" +
          "- Đối tượng: " + (data.role || "Học sinh / Phụ huynh") + "\n" +
          "- Chương trình: " + (data.course || "") + "\n" +
          "- Ghi chú: " + (data.note || "(không có)") + "\n" +
          "- Thời gian: " + submittedAt + "\n",
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok", message: "Saved to Google Sheet" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "ready", service: "Co Loan Day Toan Lead Webhook" })
  ).setMimeType(ContentService.MimeType.JSON);
}
