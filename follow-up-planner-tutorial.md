# Build a Follow-up Planner with Vanilla JavaScript

By Jashandeep Jaswal

This tutorial walks through the Follow-up Planner demo. It accepts a recipient, due date, and contact channel, then lets you complete or reopen the task. The planner runs in the browser and does not send messages.

[Try the live planner](https://jashanonline.github.io/jashaan/#planner) · [HTML](./index.html) · [JavaScript](./app.js)

## 1. Run the demo and inspect the form

Open the live demo or download this repository and open `index.html`. The `followup-form` form has a required recipient field, a required date input, and a channel selector with Email, SMS, and Phone. The script renders tasks in the `followups` list. Use fictional contacts while testing.

## 2. Create a task

The shared `onSubmit` helper cancels the browser's default form submission and converts `FormData` into a plain object. Native form validation checks the required fields. The `cleanName` helper trims the recipient and rejects whitespace-only names.

```javascript
onSubmit('followup-form', (data, form) => {
  const name = cleanName(data, form);
  if (!name) return;
  tasks.push({
    name,
    date: data.date,
    channel: data.channel,
    done: false
  });
  save('jashaan-demo-followups', tasks);
  form.reset();
  renderTasks();
});
```

The resulting task has four fields. The `done` flag lets a single task switch between open and completed states.

## 3. Sort and render the tasks

`renderTasks()` sorts a copy of the array by due date, then replaces the list's children. An HTML date input supplies a normalized date string such as `2027-01-15`. Those strings sort in calendar order for the ordinary four-digit years used by the demo. Copying first keeps the original array order intact.

For each task, the renderer creates a list item, a text label, and a button. Using `textContent` for the label displays user input as text. The button's accessible label includes the recipient so it is clear which task it controls.

## 4. Complete a task and persist the result

The click handler toggles the task's `done` flag, saves the array to `localStorage`, and updates the button text between **Complete** and **Reopen**. Updating the existing button preserves keyboard focus. On reload, the shared `load` helper reads the stored JSON and the renderer restores the matching button label.

The storage key is `jashaan-demo-followups`. Records are specific to the site origin and browser profile. If writing fails, the UI reports that changes will only last until the page closes or reloads. Date values are planning fields. The demo has no background scheduler.

## 5. Test the workflow

1. Add two fictional recipients in reverse due-date order and confirm the earlier date displays first.
2. Complete one task, reload the page, and confirm its action still says **Reopen**.
3. Reopen it and confirm its action returns to **Complete**.
4. Submit a blank or whitespace-only recipient and confirm that no task is added.

To extend the planner, give each task a stable ID before adding editing or deletion. That will let you target a single task when recipients share the same name.
