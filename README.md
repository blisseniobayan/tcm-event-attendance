# TCM Event Attendance Tracker

**The Career Multiverse** | Built by Bliss Eniobayan  
_From Invisible to Irresistible_

---

A branded, mobile-first event attendance tracker for TCM community events and webinars. Members submit their name, email, event, date, and a reflection. Admins can view all records, filter by event or date, and export attendee emails — all backed by Google Sheets.

---

## What's in this project

| File | Purpose |
|---|---|
| `src/App.jsx` | The entire React app — member form, success screen, admin dashboard |
| `src/main.jsx` | React entry point |
| `index.html` | HTML shell for Vite |
| `Code.gs` | Google Apps Script — connects the form to Google Sheets |
| `package.json` | Project dependencies (React + Vite) |
| `vite.config.js` | Vite build config |
| `netlify.toml` | Netlify build and redirect rules |

---

## Step 1 — Set up your Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a **new blank spreadsheet**.
2. Name it something like `TCM Event Attendance`.
3. Leave it open — you'll come back to it.

---

## Step 2 — Deploy the Google Apps Script

1. Inside your Google Sheet, click **Extensions → Apps Script**.
2. Delete any existing code in the editor.
3. Open `Code.gs` from this project and **paste the entire contents** into the Apps Script editor.
4. Press **Ctrl+S** (or Cmd+S on Mac) to save. Name the project `TCM Attendance`.
5. Click **Deploy → New Deployment**.
6. Set the following:
   - **Type:** Web App
   - **Description:** TCM Attendance v1
   - **Execute as:** Me (your Google account)
   - **Who has access:** Anyone
7. Click **Deploy**.
8. Google will ask you to **Authorise** — click through the permissions (this is your own script accessing your own Sheet).
9. Copy the **Web App URL** — it looks like:  
   `https://script.google.com/macros/s/AKfycb.../exec`
10. Keep this URL — you need it in the next step.

> **⚠ Important:** Every time you edit `Code.gs` and want to apply changes, you must go to  
> **Deploy → Manage Deployments → Edit → New Version → Deploy** to publish the updated code.

---

## Step 3 — Configure the app

1. Open `src/App.jsx` in your code editor.
2. At the top of the file, find this line:

```js
const APPS_SCRIPT_URL = ""; // Paste your Web App URL here
```

3. Replace the empty string with your Web App URL:

```js
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
```

4. Save the file.

> The admin password is already set to `TCMGlobal2620!` in both `App.jsx` and `Code.gs`. Do not change one without changing the other.

---

## Step 4 — Run locally (optional)

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Step 5 — Deploy to Netlify

### Option A — Netlify CLI (fastest)

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option B — Netlify Dashboard (no terminal needed)

1. Go to [app.netlify.com](https://app.netlify.com) and log in.
2. Click **Add new site → Import an existing project**.
3. Connect your GitHub/GitLab repo (push this folder to a repo first), or drag the `dist` folder directly.
4. If importing from Git:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

Your live URL will look like: `https://tcm-attendance.netlify.app`

---

## Step 6 — Test end to end

1. Open your live Netlify URL.
2. Fill in the member form and submit.
3. Open your Google Sheet — a new row should appear in the `Attendance` tab.
4. Click **Admin** (tiny link at the bottom of the form).
5. Enter password: `TCMGlobal2620!`
6. You should see the record you just submitted.

---

## Admin Dashboard features

| Feature | Detail |
|---|---|
| **Password protection** | Admin password required to access dashboard |
| **Stats panel** | Total submissions, unique members, events tracked, avg per event |
| **Event breakdown** | Visual bar chart showing attendance per event |
| **Filter by event** | Dropdown to isolate one event |
| **Filter by date** | Dropdown to view one specific date |
| **Sort** | Newest first or oldest first |
| **Expandable rows** | Click any row to read the member's full reflection |
| **Copy all emails** | One-click copy of all unique attendee emails for your mailing list |

---

## Customising event names

The event dropdown list is in `src/App.jsx`, near the top:

```js
const TCM_EVENTS = [
  "LinkedIn in Practice",
  "TCM Monthly Webinar — Personal Brand Identity",
  // ... add or remove events here
  "Other",
];
```

Always keep `"Other"` as the last item — it triggers a free-text input field.

---

## How data flows

```
Member fills form
    ↓
React (App.jsx) sends POST to Apps Script URL
    ↓
Code.gs receives POST → appends row to Google Sheet
    ↓
Admin opens dashboard
    ↓
React sends GET to Apps Script URL with admin key
    ↓
Code.gs verifies key → returns all rows as JSON
    ↓
Dashboard renders records with filters
```

---

## Changing the admin password

Update it in **two places**:

1. `src/App.jsx` — line at the top:
   ```js
   const ADMIN_PASSWORD = "TCMGlobal2620!";
   ```

2. `Code.gs` — line near the top:
   ```js
   var ADMIN_KEY = "TCMGlobal2620!";
   ```

After changing `Code.gs`, remember to **redeploy** the Apps Script (Deploy → Manage Deployments → Edit → New Version → Deploy).

---

## Support

Questions? Email **helloblisseniobayan@gmail.com**  
Site: [bliss-soyooye.netlify.app](https://bliss-soyooye.netlify.app)  
Instagram: [@bliss.eniobayan](https://instagram.com/bliss.eniobayan)

---

_The Career Multiverse — Internal Use Only — March 2026_
