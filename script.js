// Sync form/company inputs to preview
function $(id) {
  return document.getElementById(id);
}

const bindings = [
  // summary table
  ["ticket-number", "pv-ticket-number", ""],
  ["passenger-name", "pv-passenger-name", ""],
  ["reservation-no", "pv-reservation-no", ""],
  ["ticket-issued-date", "pv-ticket-issued-date", ""],
  ["airlines-conf-no", "pv-airlines-conf-no", ""],
  ["status", "pv-status", ""],
  // tabs
  ["trip-type", "pv-trip-type", "Round Trip"],
  ["route-out", "pv-route-out", "KTM - ZRH"],
  ["outbound-date", "pv-outbound-date", "Fri, Dec 12, 2025"],
  ["route-in", "pv-route-in", "ZRH - KTM"],
  ["inbound-date", "pv-inbound-date", "Tue, Mar 24, 2026"],
  ["pax", "pv-pax", "1 ADT"],
   // segment title
   ["segment-title", "pv-seg1-title", "KTM(Kathmandu) - ZRH(Zurich)"],
  // flights
  ["f1-airline", "pv-f1-airline", "Emirates"],
  ["f1-flight-no", "pv-f1-flight-no", "EK-2263"],
  ["f1-operated-by", "pv-f1-operated-by", ""],
  ["f1-from-airport", "pv-f1-from-airport", "Tribhuvan Int'l Airport (KTM)"],
  ["f1-to-airport", "pv-f1-to-airport", "Dubai Int'l Airport (DXB)"],
  ["f1-from-datetime", "pv-f1-from-datetime", "Fri, Dec 12, 2025 09:20 AM"],
  ["f1-to-datetime", "pv-f1-to-datetime", "Fri, Dec 12, 2025 12:45 PM"],
  ["f1-from-terminal", "pv-f1-from-terminal", "Terminal : 1"],
  ["f1-to-terminal", "pv-f1-to-terminal", "Terminal : 3"],
  ["f1-duration", "pv-f1-duration", "05 Hr 10 Mins"],

  ["f2-airline", "pv-f2-airline", "Emirates"],
  ["f2-flight-no", "pv-f2-flight-no", "EK-85"],
  ["f2-operated-by", "pv-f2-operated-by", ""],
  ["f2-from-airport", "pv-f2-from-airport", "Dubai Int'l Airport (DXB)"],
  ["f2-to-airport", "pv-f2-to-airport", "Zurich Airport (ZRH)"],
  ["f2-from-datetime", "pv-f2-from-datetime", "Fri, Dec 12, 2025 15:55 PM"],
  ["f2-to-datetime", "pv-f2-to-datetime", "Fri, Dec 12, 2025 19:50 PM"],
  ["f2-from-terminal", "pv-f2-from-terminal", "Terminal : 3"],
  ["f2-to-terminal", "pv-f2-to-terminal", "Terminal : 3"],
  ["f2-duration", "pv-f2-duration", "06 Hr 55 Mins"],

  ["f3-airline", "pv-f3-airline", "Airline"],
  ["f3-flight-no", "pv-f3-flight-no", "CX-640"],
  ["f3-operated-by", "pv-f3-operated-by", ""],
  ["f3-from-airport", "pv-f3-from-airport", ""],
  ["f3-to-airport", "pv-f3-to-airport", ""],
  ["f3-from-datetime", "pv-f3-from-datetime", ""],
  ["f3-to-datetime", "pv-f3-to-datetime", ""],
  ["f3-from-terminal", "pv-f3-from-terminal", ""],
  ["f3-to-terminal", "pv-f3-to-terminal", ""],
  ["f3-duration", "pv-f3-duration", ""],

  ["f4-airline", "pv-f4-airline", "Airline"],
  ["f4-flight-no", "pv-f4-flight-no", ""],
  ["f4-operated-by", "pv-f4-operated-by", ""],
  ["f4-from-airport", "pv-f4-from-airport", ""],
  ["f4-to-airport", "pv-f4-to-airport", ""],
  ["f4-from-datetime", "pv-f4-from-datetime", ""],
  ["f4-to-datetime", "pv-f4-to-datetime", ""],
  ["f4-from-terminal", "pv-f4-from-terminal", ""],
  ["f4-to-terminal", "pv-f4-to-terminal", ""],
  ["f4-duration", "pv-f4-duration", ""],

  ["conn1-time", "pv-conn1-time", "Connection Time: 03 Hr 10 Min"],
  ["conn2-time", "pv-conn2-time", ""],
  ["conn3-time", "pv-conn3-time", ""],

  ["hand-carry", "pv-hand-carry", "7KG - CHGS MAY APPLY IF BAGS EXCEED TTL WGT ALLOWANCE"],
  ["baggage-allowance", "pv-baggage-allowance", "KTM - ZRH : 25kg\nZRH - KTM : 25kg\nCHGS MAY APPLY IF BAGS EXCEED TTL WGT ALLOWANCE"],
  ["charges", "pv-charges", "Exchange : Airlines Exchange Charges + Fare Difference + Agency Charges\nRefund : Partially Refundable (Airlines Cancellation Charges + Agency Charges) + NPR 15 Bank Charges\n* TERMS AND CONDITIONS APPLY."],
];

const optionalPreviewIds = new Set([
  "pv-f1-operated-by",
  "pv-f2-operated-by",
  "pv-f3-operated-by",
  "pv-f4-operated-by",
]);

bindings.forEach(([inputId, previewId, fallback]) => {
  const inputEl = $(inputId);
  const previewEl = $(previewId);
  if (!inputEl || !previewEl) return;

  const update = () => {
    const v = inputEl.value.trim();
    const isOptional = optionalPreviewIds.has(previewId);
    const displayValue = v || (isOptional ? "" : fallback || "-");
    previewEl.textContent = displayValue;
    if (isOptional) {
      const optionalWrapper = previewEl.closest(".sub");
      if (optionalWrapper) {
        optionalWrapper.style.display = displayValue ? "" : "none";
      }
    }
  };

  inputEl.addEventListener("input", update);
  update();
});

// Special handling: trip type toggles one-way layout on tabs
const tripTypeInput = $("trip-type");
const ticketTabs = document.querySelector(".ticket-tabs");

if (tripTypeInput && ticketTabs) {
  const applyTripTypeLayout = () => {
    const v = tripTypeInput.value.trim().toLowerCase();
    if (v.startsWith("one way")) {
      ticketTabs.classList.add("one-way");
    } else {
      ticketTabs.classList.remove("one-way");
    }
  };
  tripTypeInput.addEventListener("input", applyTripTypeLayout);
  applyTripTypeLayout();
}

// Segment add/remove (up to 4)
let activeSegments = 1;
const segmentBlocks = [
  $("segment1-block"),
  $("segment2-block"),
  $("segment3-block"),
  $("segment4-block"),
];
const connectionBlocks = [
  $("conn1-block"),
  $("conn2-block"),
  $("conn3-block"),
];
const segmentCards = [
  $("segment1-card"),
  $("segment2-card"),
  $("segment3-card"),
  $("segment4-card"),
];
const connectionRows = [
  $("conn1-row"),
  $("conn2-row"),
  $("conn3-row"),
];

const applySegmentVisibility = () => {
  segmentBlocks.forEach((el, idx) => {
    if (!el) return;
    el.style.display = idx < activeSegments ? "" : "none";
  });
  segmentCards.forEach((el, idx) => {
    if (!el) return;
    el.style.display = idx < activeSegments ? "" : "none";
  });
  connectionBlocks.forEach((el, idx) => {
    if (!el) return;
    el.style.display = idx < activeSegments - 1 ? "" : "none";
  });
  updateConnectionRows();
};

// Show connection rows in preview only when there is a value
const updateConnectionRows = () => {
  connectionRows.forEach((row, idx) => {
    if (!row) return;
    const input = $("conn" + (idx + 1) + "-time");
    const hasValue = input && input.value.trim().length > 0;
    const allowedBySegments = idx < activeSegments - 1;
    row.style.display = hasValue && allowedBySegments ? "" : "none";
  });
};

const addBtn = $("add-segment-btn");
const removeBtn = $("remove-segment-btn");

if (addBtn && removeBtn) {
  addBtn.addEventListener("click", () => {
    if (activeSegments < 4) {
      activeSegments += 1;
      applySegmentVisibility();
    }
  });
  removeBtn.addEventListener("click", () => {
    if (activeSegments > 1) {
      activeSegments -= 1;
      applySegmentVisibility();
    }
  });
  // initial state: only first segment visible
  applySegmentVisibility();
}

// Re-evaluate connection preview rows when times change
["conn1-time", "conn2-time", "conn3-time"].forEach((id) => {
  const el = $(id);
  if (!el) return;
  el.addEventListener("input", updateConnectionRows);
});

// Logo handling
const logoInput = $("logo-input");
const logoPreview = $("logo-preview");
const logoPlaceholder = $("logo-placeholder");
const ticketLogo = $("ticket-logo");

let logoDataUrl = null;

if (logoInput) {
  logoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      logoDataUrl = ev.target.result;

      // Update header logo
      logoPreview.src = logoDataUrl;
      logoPreview.style.display = "block";
      logoPlaceholder.style.display = "none";

      // Update ticket logo in preview and PDF
      if (ticketLogo) {
        ticketLogo.src = logoDataUrl;
      }
    };
    reader.readAsDataURL(file);
  });
}

// Print ticket preview instead of PDF download


