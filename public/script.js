/**
 * ============================================================================
 * CẤU HÌNH NHANH — CÔ LOAN DẠY TOÁN (IOT Style)
 * (Cập nhật số Hotline/Zalo & YouTube Shorts ID thật tại đây trước khi công bố)
 * ============================================================================
 */
const SITE_CONFIG = {
  brandName: "CÔ LOAN DẠY TOÁN",

  // Điền số Hotline / Zalo thật của cô Loan (VD: "0912.345.678" & "0912345678")
  hotlineDisplay: "",
  hotlineRaw: "",
  zaloPhone: "",

  // Dán YouTube Shorts ID thật (VD: "dQw4w9WgXcQ") để phát trực tiếp trong khung 9:16
  youtubeVideoId: "",

  // Dán URL Google Apps Script Web App (https://script.google.com/macros/s/.../exec)
  // Xem hướng dẫn nhanh trong file google-apps-script.gs của dự án
  googleSheetWebhookUrl: "",

  countdownHours: 6,
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initScrollEffects();
  initScrollReveal();
  initStatCounters();
  initCourseFilters();
  initFeedbackFilters();
  initPricingSelectButtons();
  initFaqAccordion();
  initCountdownTimer();
  initVideoPreview();
  initLeadForms();
});

/* 1. Đồng bộ Hotline, Zalo & YouTube Shorts */
function applySiteConfig() {
  if (SITE_CONFIG.hotlineDisplay && SITE_CONFIG.hotlineRaw) {
    document.querySelectorAll("[data-hotline-text]").forEach((el) => {
      el.textContent = SITE_CONFIG.hotlineDisplay;
    });
    document.querySelectorAll("[data-hotline-link]").forEach((el) => {
      el.setAttribute("href", `tel:${SITE_CONFIG.hotlineRaw}`);
    });
  }

  if (SITE_CONFIG.zaloPhone) {
    document.querySelectorAll("[data-zalo-link]").forEach((el) => {
      el.setAttribute("href", `https://zalo.me/${SITE_CONFIG.zaloPhone}`);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
    const successZaloBtn = document.getElementById("successZaloBtn");
    if (successZaloBtn) successZaloBtn.textContent = "Mở Zalo nhận Sổ tay PDF";
  }

  const ytLink = document.getElementById("shortsExternalLink");
  if (ytLink && SITE_CONFIG.youtubeVideoId) {
    ytLink.href = `https://youtube.com/shorts/${SITE_CONFIG.youtubeVideoId}`;
    ytLink.target = "_blank";
    ytLink.rel = "noopener";
    ytLink.textContent = "Xem trực tiếp trên YouTube Shorts ↗";
  }
}

/* 2. Thanh tiến độ đọc & Nút cuộn lên đầu trang */
function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", scrollTop > 480);
    }
  };

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 3. Scroll Reveal nhẹ nhàng cho toàn trang */
function initScrollReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* 4. Đếm số mượt mà */
function initStatCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length || !("IntersectionObserver" in window)) return;

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (Number.isNaN(target)) return;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.max(1, Math.round(eased * target)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* 5. Bộ lọc chương trình học theo khối lớp (IOT Pills) */
function initCourseFilters() {
  const buttons = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll("#coursesGrid .course-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      cards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const match = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("is-visible");
      });
    });
  });
}

/* 6. Bộ lọc Feedback học viên & phụ huynh */
function initFeedbackFilters() {
  const buttons = document.querySelectorAll(".fb-tab");
  const cards = document.querySelectorAll("#feedbackGrid .fb-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.fbFilter;
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.fbCat === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* 7. Chọn gói từ Thẻ Khóa Học -> Tự điền vào Form & nháy viền sáng */
function initPricingSelectButtons() {
  const courseSelects = document.querySelectorAll('select[name="course"]');

  document.querySelectorAll("[data-select-course]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const courseValue = btn.dataset.selectCourse;
      courseSelects.forEach((select) => {
        for (const opt of select.options) {
          if (opt.value === courseValue) {
            select.value = courseValue;
            select.classList.add("is-highlighted");
            setTimeout(() => select.classList.remove("is-highlighted"), 1600);
            break;
          }
        }
      });

      const targetFormSection = document.getElementById("dang-ky");
      if (targetFormSection) {
        e.preventDefault();
        targetFormSection.scrollIntoView({ behavior: "smooth", block: "start" });
        const nameInput = targetFormSection.querySelector('input[name="name"]');
        setTimeout(() => nameInput && nameInput.focus(), 550);
      }
    });
  });
}

/* 8. FAQ Accordion mượt */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* 9. Đồng hồ đếm ngược giữ suất ưu đãi */
function initCountdownTimer() {
  const STORAGE_KEY = "co_loan_day_toan_iot_deadline_v1";
  let deadline = Number(localStorage.getItem(STORAGE_KEY));
  const now = Date.now();

  if (!deadline || deadline < now) {
    deadline = now + SITE_CONFIG.countdownHours * 3600 * 1000 + 24 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(deadline));
  }

  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-minutes");
  const sEl = document.getElementById("cd-seconds");
  if (!hEl || !mEl || !sEl) return;

  const tick = () => {
    const diff = Math.max(0, deadline - Date.now());
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

/* 10. Phát Video YouTube Shorts 9:16 hoặc mở Thẻ Xem Trước */
function initVideoPreview() {
  const frame = document.getElementById("shortsDemoFrame");
  if (!frame) return;

  const openVideo = () => {
    if (frame.classList.contains("is-playing")) return;
    frame.classList.add("is-playing");

    if (SITE_CONFIG.youtubeVideoId) {
      const embedUrl = `https://www.youtube.com/embed/${SITE_CONFIG.youtubeVideoId}?autoplay=1&rel=0`;
      frame.innerHTML = `<iframe src="${embedUrl}" title="Bài giảng mẫu Toán THPT — Cô Loan Dạy Toán" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    } else {
      frame.innerHTML = `
        <div class="shorts-preview-card">
          <div>
            <span class="shorts-preview-card__badge">Video Shorts Đang Cập Nhật</span>
            <h4>3 Điểm Nổi Bật Bài Giảng Cô Loan</h4>
            <ul>
              <li><strong>1. Hiểu bản chất 3 phút đầu:</strong> Vẽ sơ đồ tư duy trực quan trước khi áp công thức.</li>
              <li><strong>2. Casio thông minh:</strong> Kiểm chứng nhanh tích phân, nghiệm &amp; tọa độ Oxyz.</li>
              <li><strong>3. Thực hành Azota:</strong> Đề luyện Đúng/Sai &amp; Trả lời ngắn chấm điểm ngay.</li>
            </ul>
          </div>
          <a href="#dang-ky" class="iot-btn iot-btn--amber iot-btn--full" style="padding:10px 14px;font-size:0.78rem;">
            Nhận link bài giảng mẫu
          </a>
        </div>
      `;
    }
  };

  frame.addEventListener("click", openVideo);
  frame.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openVideo();
    }
  });
}

/* 11. Xử lý Form Đăng Ký */
function initLeadForms() {
  const forms = document.querySelectorAll(".js-lead-form");
  const successModal = document.getElementById("successModal");
  const summaryEl = document.getElementById("successSummary");
  const closeBtn = successModal?.querySelector(".modal__close");
  const doneBtn = document.getElementById("closeSuccessBtn");

  const closeSuccess = () => successModal?.classList.remove("is-open");
  closeBtn?.addEventListener("click", closeSuccess);
  doneBtn?.addEventListener("click", closeSuccess);
  successModal?.addEventListener("click", (e) => {
    if (e.target === successModal) closeSuccess();
  });

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        role: String(formData.get("role") || "Học sinh / Phụ huynh").trim(),
        name: String(formData.get("name") || "").trim(),
        phone: String(formData.get("phone") || "").replace(/\s+/g, ""),
        course: String(formData.get("course") || ""),
        note: String(formData.get("note") || "").trim(),
        sourceForm: form.id,
        pageUrl: window.location.href,
        submittedAt: new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
      };

      if (!payload.name) {
        alert("Vui lòng nhập họ và tên nhé!");
        form.querySelector('input[name="name"]')?.focus();
        return;
      }

      if (!/^(0|\+84)\d{8,10}$/.test(payload.phone)) {
        alert("Vui lòng nhập đúng số điện thoại (ví dụ: 0912345678) để cô Loan liên hệ qua Zalo hoặc điện thoại nhé!");
        form.querySelector('input[name="phone"]')?.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang lưu thông tin...";

      try {
        // Luôn lưu bản dự phòng trên trình duyệt
        const saved = JSON.parse(localStorage.getItem("co_loan_day_toan_demo_leads") || "[]");
        saved.push(payload);
        localStorage.setItem("co_loan_day_toan_demo_leads", JSON.stringify(saved));

        // Đẩy trực tiếp về Google Sheets qua Google Apps Script Web App (text/plain tránh lỗi CORS preflight)
        if (SITE_CONFIG.googleSheetWebhookUrl) {
          await fetch(SITE_CONFIG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
        }

        if (summaryEl) {
          summaryEl.innerHTML = `
            Cảm ơn <strong>${escapeHtml(payload.name)}</strong>!<br/>
            Thông tin đăng ký của bạn (SĐT/Zalo: <strong>${escapeHtml(payload.phone)}</strong> — <em>${escapeHtml(payload.course)}</em>) đã được ghi nhận.<br/><br/>
            <strong>Cô Loan sẽ gửi tài liệu và liên hệ lại với bạn qua Zalo hoặc điện thoại trong vòng 24 giờ tới!</strong>
          `;
        }
        form.reset();
        successModal?.classList.add("is-open");
      } catch (err) {
        alert("Có lỗi kết nối, bạn vui lòng thử bấm gửi lại sau ít giây nhé!");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    });
  });
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
