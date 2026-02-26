/*
 Adobe Stock License History Full Exporter
 ------------------------------------------
 Author: Steven Sroba
 Version: 1.0
 Date: February 26, 2026

 Description:
 Runs inside the authenticated Adobe Stock License History page.
 Automatically iterates through all pages and downloads one combined CSV file
 containing all license history records.

 Usage:
 1. Navigate to https://stock.adobe.com/Dashboard/LicenseHistory
 2. Open Developer Tools (Console tab)
 3. Paste this script and press Enter
 4. Wait for it to complete
 5. CSV will download automatically

 Notes:
 - Requires authenticated session
 - Designed for paginated view (e.g., "of 84 pages")
 - Deduplicates rows automatically
*/

(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const norm = (s) =>
    (s || "")
      .replace(/\u202f/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  function getTotalPages() {
    const m = document.body.innerText.match(/of\s+(\d+)\s+pages/i);
    return m ? parseInt(m[1], 10) : 1;
  }

  function getCurrentPage() {
    const nextBtn = document.querySelector('button[aria-label^="Next"]');
    if (!nextBtn) return 1;
    const m = nextBtn.getAttribute("aria-label").match(/Next,\s*(\d+)/i);
    return m ? parseInt(m[1], 10) : 1;
  }

  function getNextButton() {
    return document.querySelector('button[aria-label^="Next"]');
  }

  function extractTableRows() {
    const table = document.querySelector("table");
    if (!table) return [];

    const rows = Array.from(table.querySelectorAll("tr")).slice(1);

    return rows.map(tr => {
      const tds = Array.from(tr.cells);
      const data = tds
        .slice(1, tds.length - 1)
        .map(td => norm(td.innerText));

      return {
        DATE: data[0] || "",
        AUTHOR: data[1] || "",
        "ASSET ID": (data[2] || "").replace(/^#/, ""),
        LICENSE: data[3] || "",
        "LICENSED BY": data[4] || "",
        "MEDIA TYPE": data[5] || "",
        PRICE: data[6] || ""
      };
    });
  }

  function toCsv(rows) {
    const headers = [
      "DATE",
      "AUTHOR",
      "ASSET ID",
      "LICENSE",
      "LICENSED BY",
      "MEDIA TYPE",
      "PRICE"
    ];

    const escape = (value) => {
      const s = String(value ?? "");
      if (/[",\n]/.test(s)) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    };

    const lines = [headers.join(",")];
    for (const row of rows) {
      lines.push(headers.map(h => escape(row[h])).join(","));
    }

    return lines.join("\n");
  }

  function downloadCsv(filename, content) {
    const blob = new Blob([content], {
      type: "text/csv;charset=utf-8"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function waitForTableChange(previousSignature) {
    for (let i = 0; i < 60; i++) {
      await sleep(250);
      const table = document.querySelector("table");
      if (!table) continue;
      const firstRow = table.querySelectorAll("tr")[1];
      if (!firstRow) continue;

      const sig = norm(firstRow.innerText).slice(0, 100);
      if (sig && sig !== previousSignature) return sig;
    }
    throw new Error("Timeout waiting for next page");
  }

  console.log("Starting Adobe Stock License History export...");

  const totalPages = getTotalPages();
  let currentPage = getCurrentPage();
  const allRows = [];
  const seen = new Set();

  let table = document.querySelector("table");
  if (!table) {
    console.log("No table found on page.");
    return;
  }

  let signature = norm(
    table.querySelectorAll("tr")[1]?.innerText || ""
  ).slice(0, 100);

  while (currentPage <= totalPages) {
    const rows = extractTableRows();

    for (const row of rows) {
      const key = Object.values(row).join("|");
      if (!seen.has(key)) {
        seen.add(key);
        allRows.push(row);
      }
    }

    console.log(
      `Page ${currentPage} processed. Total unique rows: ${allRows.length}`
    );

    if (currentPage >= totalPages) break;

    const nextBtn = getNextButton();
    if (!nextBtn || nextBtn.disabled) {
      console.log("Next button unavailable. Stopping.");
      break;
    }

    nextBtn.click();
    signature = await waitForTableChange(signature);
    currentPage++;
  }

  const csv = toCsv(allRows);
  const timestamp = new Date()
    .toISOString()
    .slice(0, 19)
    .replace(/[:T]/g, "-");

  downloadCsv(
    `adobe-stock-license-history-${timestamp}.csv`,
    csv
  );

  console.log(
    `Export complete. ${allRows.length} rows downloaded.`
  );
})();
