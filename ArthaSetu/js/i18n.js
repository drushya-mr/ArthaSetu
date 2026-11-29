/* Applies Kannada / English text to every element marked data-i18n. */
(function (g) {
  const D = {
    kn: {
      appName:"ಅರ್ಥಸೇತು", appTagline:"ವ್ಯಾಪಾರ ಮತ್ತು ಲೆಕ್ಕಪತ್ರದ ನಡುವೆ ಸರಳ ಸೇತುವೆ", tourBtn:"ಮಾರ್ಗದರ್ಶಿ (ಟೂರ್)",
      tabHome:"ಮುಖಪುಟ", tabLedger:"ಲೆಕ್ಕ ಪುಸ್ತಕ", tabCredit:"ಗ್ರಾಹಕರ ಸಾಲ", tabInventory:"ದಾಸ್ತಾನು", tabReports:"ವರದಿಗಳು",
      micTapToSpeak:"ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ", micHint:"ಹೀಗೆ ಹೇಳಿ: \"500 ಮಾರಾಟ\", \"200 ಖರ್ಚು\", \"ರಮೇಶ್ 100 ಕೊಡಬೇಕು\", \"ಇವತ್ತಿನ ಲೆಕ್ಕ ಹೇಳು\"",
      trySayingLabel:"👉 ಹೀಗೆ ಹೇಳಿ ನೋಡಿ:", recognizedTextLabel:"ಗುರುತಿಸಿದ ಮಾತು:", assistantReplyLabel:"ಸಹಾಯಕನ ಉತ್ತರ:",
      typeInputPlaceholder:"ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ (ಉದಾ: 500 ಮಾರಾಟ, 20 ಕೆಜಿ ಟೊಮೇಟೊ)…", sendBtn:"ಕಳುಹಿಸಿ",
      hearSummaryBtn:"🔊 ಇಂದಿನ ಲೆಕ್ಕ ಕೇಳಿ", undoBtn:"↩️ ಕೊನೆಯ ಕೆಲಸ ರದ್ದುಮಾಡಿ",
      todaySales:"ಇಂದಿನ ಮಾರಾಟ", todayExpenses:"ಇಂದಿನ ಖರ್ಚು", todayProfit:"ನಿವ್ವಳ ಲಾಭ", pendingCredit:"ಬಾಕಿ ಸಾಲ",
      goalTitle:"ದಿನದ ಲಾಭದ ಗುರಿ", goalTarget:"ಗುರಿ:", goalProgress:"ಗುರಿ ಸಾಧನೆ:",
      chartTitle:"ಮಾರಾಟ vs ಖರ್ಚು — ಕಳೆದ 7 ದಿನ", chartLegendSales:"ಮಾರಾಟ", chartLegendExpenses:"ಖರ್ಚು", sampleBadge:"ಮಾದರಿ",
      addSampleDataBtn:"ಮಾದರಿ ಡೇಟಾ ಸೇರಿಸಿ", clearSampleDataBtn:"ಮಾದರಿ ಡೇಟಾ ಅಳಿಸಿ", clearAllBtn:"ಎಲ್ಲ ಡೇಟಾ ಅಳಿಸಿ",
      recentActivity:"ಇತ್ತೀಚಿನ ವ್ಯವಹಾರಗಳು", filterAll:"ಎಲ್ಲವೂ", filterSales:"ಮಾರಾಟ", filterExpenses:"ಖರ್ಚು", filterCredit:"ಸಾಲ",
      repayment:"ವಾಪಸ್", filterNotes:"ಟಿಪ್ಪಣಿ", inventoryTitle:"ದಾಸ್ತಾನು ನಿರ್ವಹಣೆ", lowStockThresholdLabel:"ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆ ಮಿತಿ:",
      inventoryItemPlaceholder:"ವಸ್ತು (ಉದಾ: ಟೊಮೇಟೊ)…", inventoryQtyPlaceholder:"ಪ್ರಮಾಣ (ಉದಾ: 20)…", addStockBtn:"ದಾಸ್ತಾನು ಸೇರಿಸಿ",
      timeframeToday:"ಇಂದು", timeframeWeek:"ಈ ವಾರ", timeframeMonth:"ಈ ತಿಂಗಳು", downloadReportBtn:"ವರದಿ ಡೌನ್‌ಲೋಡ್ / ಪ್ರಿಂಟ್ PDF",
      reportPeriodTransactions:"ಈ ಅವಧಿಯ ವ್ಯವಹಾರಗಳು", clarifyTitle:"ವಿವರ ದೃಢೀಕರಿಸಿ", cancelBtn:"ರದ್ದುಮಾಡಿ",
      similarCustomerTitle:"ಗ್ರಾಹಕರ ದೃಢೀಕರಣ", sameCustomerBtn:"ಹೌದು, ಇದೇ ಗ್ರಾಹಕರು", newCustomerBtn:"ಇಲ್ಲ, ಹೊಸ ಗ್ರಾಹಕರು",
      missingNameTitle:"ಗ್ರಾಹಕರ ಹೆಸರು ಅಗತ್ಯವಿದೆ", customerNamePlaceholder:"ಗ್ರಾಹಕರ ಹೆಸರು (ಉದಾ: ರಮೇಶ್ / Ramesh)", saveBtn:"ಉಳಿಸಿ",
      systemFontNotice:"ಆಫ್‌ಲೈನ್ ಸಿಸ್ಟಮ್ ಫಾಂಟ್ ಬಳಸಲಾಗಿದೆ. ಯಾವುದೇ ಬಾಹ್ಯ API ಅಥವಾ ಸರ್ವರ್ ಅಗತ್ಯವಿಲ್ಲ."
    },
    en: {
      appName:"Artha Setu", appTagline:"A simple bridge between business and accounting", tourBtn:"Guide (Tour)",
      tabHome:"Home", tabLedger:"Ledger", tabCredit:"Customer Credit", tabInventory:"Stock", tabReports:"Reports",
      micTapToSpeak:"Touch to speak by voice", micHint:"Try: \"500 sales\", \"200 expenses\", \"Ramesh gave 100\", \"today's summary\"",
      trySayingLabel:"👉 Try saying this:", recognizedTextLabel:"Recognized command:", assistantReplyLabel:"Assistant reply:",
      typeInputPlaceholder:"Or type here (e.g., 500 sales, 20 kg tomatoes)...", sendBtn:"Submit",
      hearSummaryBtn:"Listen 🔊 to today's summary", undoBtn:"↩️ Undo last action",
      todaySales:"Today's Sale", todayExpenses:"Today's Expenses", todayProfit:"Net profit", pendingCredit:"Outstanding Credit",
      goalTitle:"Daily profit target", goalTarget:"Goal:", goalProgress:"Goal Achievement:",
      chartTitle:"Sales vs Expenses — Last 7 Days", chartLegendSales:"Sales", chartLegendExpenses:"Expenses", sampleBadge:"Sample",
      addSampleDataBtn:"Add Sample Data", clearSampleDataBtn:"Clear Sample Data", clearAllBtn:"Clear All Data",
      recentActivity:"Recent Transactions", filterAll:"Everything", filterSales:"Sales", filterExpenses:"Cost", filterCredit:"Loan",
      repayment:"Returned", filterNotes:"Note", inventoryTitle:"Inventory Management", lowStockThresholdLabel:"Low stock warning threshold:",
      inventoryItemPlaceholder:"Material (e.g., tomato)...", inventoryQtyPlaceholder:"Quantity (e.g., 20)...", addStockBtn:"Add inventory",
      timeframeToday:"Today", timeframeWeek:"This Week", timeframeMonth:"This Month", downloadReportBtn:"Report Download / Print PDF",
      reportPeriodTransactions:"Transactions during this period", clarifyTitle:"Confirm details", cancelBtn:"Cancel",
      similarCustomerTitle:"Confirm customer", sameCustomerBtn:"Yes, same customer", newCustomerBtn:"No, new customer",
      missingNameTitle:"Customer name needed", customerNamePlaceholder:"Customer name (e.g., Ramesh)", saveBtn:"Save",
      systemFontNotice:"Offline system font used. No external API or server is required."
    }
  };
  function apply(lang) {
    const d = D[lang] || D.kn;
    document.querySelectorAll("[data-i18n]").forEach(e => { if (d[e.dataset.i18n] !== undefined) e.textContent = d[e.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(e => { if (d[e.dataset.i18nPlaceholder] !== undefined) e.placeholder = d[e.dataset.i18nPlaceholder]; });
    document.documentElement.lang = lang;
  }
  function init() {
    const sel = document.getElementById("lang-toggle"); if (!sel) return;
    try { const s = localStorage.getItem("arthasetu_lang"); if (s) sel.value = s; } catch (e) {}
    apply(sel.value);
    sel.addEventListener("change", () => { try { localStorage.setItem("arthasetu_lang", sel.value); } catch (e) {} apply(sel.value); });
  }
  g.ArthaI18n = { apply, init };
  init();
})(window);
