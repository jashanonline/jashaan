# Build a Lead Pipeline with Vanilla JavaScript

By Jashandeep Jaswal

A lead pipeline tracks a contact from the first inquiry through the end of a sales process. This tutorial walks through a browser-based pipeline with four stages: **New**, **Contacted**, **Qualified**, and **Closed**. You’ll see how the form creates lead records, how rendering and filtering work, and how to keep records across page reloads.

[Try the live Lead Pipeline](https://jashanonline.github.io/jashaan/#pipeline) · [HTML](./index.html) · [JavaScript](./app.js)

## 1. Run the project

Clone this repository or download it as a ZIP and extract it. Open `index.html` and choose **Lead Pipeline**. Keep `app.js` and `styles.css` alongside the HTML. If local file storage is restricted by your browser, use the live demo for the persistence exercises. Use fictional contacts for testing.

The pipeline is one section of the page. Its important elements are the `lead-form` form, the `lead-filter` selector, the `leads` list, and the `lead-empty` message. The deferred script runs after the HTML has been parsed, so those elements already exist when the code queries them.

## 2. Model a lead and handle form submission

Each record has a name and a stage. A new lead starts in **New**. The browser handles the form’s required field and length limit, and the JavaScript trims the name to reject input that contains only spaces.

The repository’s submit handler does the following:

```javascript
onSubmit('lead-form', (data, form) => {
  const name = cleanName(data, form);
  if (!name) return;
  leads.push({ name, stage: 'New' });
  save('jashaan-demo-leads', leads);
  filter.value = '';
  form.reset();
  renderLeads();
});
```

The shared `onSubmit` helper prevents the default page navigation and collects field values with `FormData`. Resetting the filter makes the new lead visible even if the previous view was **Qualified** or **Closed**.

## 3. Render a filtered view and update stages

The array is the source of truth. The renderer derives the visible rows from the selected stage:

```javascript
const rows = leads.filter((lead) => !filter.value || lead.stage === filter.value);
```

For each visible lead, `renderLeads()` creates a list item, a text label, and a stage selector. It writes the lead name with `textContent` so the name is displayed as text. The stage selector has an accessible label that includes the lead name.

When a stage changes, the row’s change handler updates the underlying record and saves the full array. If a filter is active, it rebuilds the list so a record that moved out of that stage disappears from the view. It returns focus to the filter when the list is rebuilt. The empty-state message appears whenever there are no matching rows.

## 4. Keep records across reloads

The demo stores the array as JSON in `localStorage` under `jashaan-demo-leads`. On startup, the `load` helper reads and parses it. It starts with an empty array if storage is unavailable, the saved JSON is invalid, or the parsed value is not an array. If a write fails, the interface shows a status message and continues using its in-memory data.

Browser storage is local to the browser profile and site origin. The demo has no sign-in, shared database, or synchronization. A production CRM would need server-side validation, authentication, access controls, and records with stable identifiers.

## 5. Test the workflow

1. Add **Alex Demo** and confirm the stage is **New**.
2. Filter by **New**, then move Alex to **Contacted**. The record should disappear from that filtered view.
3. Select **Contacted** and confirm the record appears. Reload, reselect **Contacted**, and verify the saved stage.
4. Choose a stage with no leads and check that the empty-state message appears.
5. Submit a name made only of spaces and check that the form rejects it.

A useful extension is to add a stable record ID before implementing edit or delete actions. That lets you target one record even when two leads have the same name.
