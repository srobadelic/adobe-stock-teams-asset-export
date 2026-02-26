# Adobe Stock Teams License History Exporter

**Author:** Steven Sroba
**Version:** 1.0
**Date:** February 26, 2026

---

## Overview

This script exports the complete **Adobe Stock Teams License History** from the authenticated dashboard into a single CSV file.

Adobe does not provide any built-in method to export license history for Adobe Stock Teams accounts. There is no CSV export option, no reporting tool, and no accessible API endpoint for Teams license asset history.

This script solves that problem by automating:

* Reading the paginated Teams license history table
* Iterating through all pages
* Extracting all rows and relevant columns
* Deduplicating entries
* Downloading one consolidated CSV file

It runs directly inside your authenticated Adobe Stock Teams session.

---

## Why This Exists

For Adobe Stock Teams users:

* There is no export button
* There is no reporting dashboard
* There is no downloadable license log
* There is no supported API for Teams license history
* Manual copy-paste across dozens of pages is inefficient and error-prone

This script provides a practical, client-side solution for:

* Internal asset auditing
* License tracking
* Financial reconciliation
* Credit usage tracking
* Compliance documentation
* Archival records

---

## Designed Specifically For

This script is intended for:

* Adobe Stock Teams accounts
* Paginated License History view
* Dashboard page:

```
https://stock.adobe.com/Dashboard/LicenseHistory
```

It extracts the Teams license table labeled:

```
License history
### assets
```

And iterates through all pages shown as:

```
of X pages
```

---

## Features

* Automatically detects total page count
* Navigates through all pages using the Next button
* Extracts only relevant columns:

  * Date
  * Author
  * Asset ID
  * License
  * Licensed By
  * Media Type
  * Price
* Cleans formatting inconsistencies
* Deduplicates rows automatically
* Exports a properly escaped CSV
* No API access required
* No credentials stored
* Runs entirely client-side
* Designed for Teams license history structure

---

## Requirements

* Adobe Stock Teams subscription
* Authenticated Adobe session
* Modern browser (Chrome, Edge, Brave, etc.)
* Access to Developer Tools Console

---

## How To Use

1. Log into Adobe Stock with your Teams account.
2. Navigate to:

```
https://stock.adobe.com/Dashboard/LicenseHistory
```

3. Open Developer Tools and go to the Console tab.
4. Click once anywhere on the page to ensure it is focused.
5. Paste the contents of `adobe-stock-license-history-exporter.js`.
6. Press Enter.
7. Wait for completion.
8. A CSV file will automatically download.

Do not switch tabs while the script is running.

---

## Output

The script downloads a file named:

```
adobe-stock-license-history-YYYY-MM-DD-HH-MM-SS.csv
```

Columns included:

* DATE
* AUTHOR
* ASSET ID
* LICENSE
* LICENSED BY
* MEDIA TYPE
* PRICE

---

## Data Handling & Security

* No external network requests
* No data transmitted outside your browser
* No Adobe API usage
* No credentials accessed or stored
* Runs entirely within your authenticated session

All data processing occurs locally in the browser.

---

## Limitations

* Requires paginated table view
* Relies on Adobe’s current DOM structure
* If Adobe modifies the License History layout, selector updates may be required
* Must remain on the page until completion

---

## Troubleshooting

**Table not found**

Confirm you are on:

```
https://stock.adobe.com/Dashboard/LicenseHistory
```

**Stops early**

Ensure the page fully loads between navigations. If needed, increase the page wait timeout in the script.

**Duplicate rows**

Automatic deduplication is included.

---

## Legal Notice

This script is not affiliated with, endorsed by, or supported by Adobe.

Provided as-is for internal business use.
