# Contact form → Email + Google Sheet (5-minute setup)

The website contact form sends each enquiry to a **Google Apps Script Web App**, which:

1. Appends the enquiry as a row in a **Google Sheet** (for tracking and follow-up), and
2. Emails you a notification.

No server or paid service required — it runs free on your Google account.

---

## Steps

1. **Create the Sheet**
   - Go to <https://sheets.google.com> and create a new spreadsheet.
   - Name it e.g. `My Next Ops — Enquiries`. (The script creates an `Enquiries` tab with headers automatically.)

2. **Add the script**
   - In the sheet: **Extensions → Apps Script**.
   - Delete the default `Code.gs` contents and paste everything from `Code.gs` (this folder).
   - At the top of the file, set:
     - `NOTIFY_EMAIL` → the address that should receive enquiry alerts.
     - `SHEET_NAME` → leave as `Enquiries` unless you want a different tab name.
   - Click **Save**.

3. **Deploy as a Web App**
   - Click **Deploy → New deployment**.
   - Select type **Web app** (gear icon → Web app).
   - Description: `Contact endpoint`.
   - **Execute as:** *Me*.
   - **Who has access:** *Anyone*.
   - Click **Deploy**, then **Authorize access** and allow the permissions (needed to write to the Sheet and send email).
   - Copy the **Web app URL** (looks like `https://script.google.com/macros/s/AKfy…/exec`).

4. **Connect the website**
   - Open `src/app/core/app-config.ts` in the project.
   - Paste the URL into `contactEndpoint`:
     ```ts
     export const APP_CONFIG = {
       contactEndpoint: 'https://script.google.com/macros/s/AKfy…/exec',
     };
     ```
   - Rebuild / redeploy the site.

5. **Test it**
   - Open the URL in a browser — you should see `{"result":"ok",...}`.
   - Submit the contact form on the site. A row appears in the Sheet and you get an email.

---

## Notes

- The form posts as `text/plain` on purpose — this avoids a CORS preflight so the browser request succeeds against Apps Script.
- While `contactEndpoint` is empty, the form still validates and shows a success message (handy for local development) but does not send anything.
- To change what’s stored, edit the `HEADERS` array and `appendRow_()` in `Code.gs`.
- If you later redeploy the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
