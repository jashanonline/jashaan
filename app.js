const stages = ['New', 'Contacted', 'Qualified', 'Closed'];
const byId = (id) => document.getElementById(id);
const filter = byId('lead-filter');
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function load(key) {
  try {
    const records = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}

function save(key, records) {
  try {
    localStorage.setItem(key, JSON.stringify(records));
  } catch {
    byId('storage-status').textContent = 'Browser storage is unavailable. Changes will last until you close or reload this page.';
  }
}

const leads = load('jashaan-demo-leads');
const tasks = load('jashaan-demo-followups');

function addOptions(select) {
  for (const stage of stages) select.add(new Option(stage, stage));
}

function renderLeads() {
  const rows = leads.filter((lead) => !filter.value || lead.stage === filter.value);
  byId('leads').replaceChildren(...rows.map((lead) => {
    const row = document.createElement('li');
    const name = document.createElement('span');
    name.textContent = lead.name;
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Stage for ' + lead.name);
    addOptions(select);
    select.value = lead.stage;
    select.addEventListener('change', () => {
      lead.stage = select.value;
      save('jashaan-demo-leads', leads);
      if (filter.value) {
        renderLeads();
        filter.focus();
      }
    });
    row.append(name, select);
    return row;
  }));
  byId('lead-empty').hidden = rows.length > 0;
}

function renderTasks() {
  const sorted = [...tasks].sort((a, b) => a.date.localeCompare(b.date));
  byId('followups').replaceChildren(...sorted.map((task) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = task.date + ' · ' + task.name + ' · ' + task.channel;
    const action = document.createElement('button');
    const update = () => {
      action.textContent = task.done ? 'Reopen' : 'Complete';
      action.setAttribute('aria-label', action.textContent + ' follow-up for ' + task.name);
    };
    update();
    action.addEventListener('click', () => {
      task.done = !task.done;
      save('jashaan-demo-followups', tasks);
      update();
    });
    row.append(label, action);
    return row;
  }));
  byId('followup-empty').hidden = sorted.length > 0;
}

function onSubmit(id, callback) {
  byId(id).addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    callback(Object.fromEntries(new FormData(form)), form);
  });
}

function cleanName(data, form) {
  const name = data.name.trim();
  if (!name) {
    const field = form.elements.namedItem('name');
    field.setCustomValidity('Enter a name.');
    field.reportValidity();
    field.addEventListener('input', () => field.setCustomValidity(''), { once: true });
  }
  return name;
}

onSubmit('lead-form', (data, form) => {
  const name = cleanName(data, form);
  if (!name) return;
  leads.push({ name, stage: 'New' });
  save('jashaan-demo-leads', leads);
  filter.value = '';
  form.reset();
  renderLeads();
});

onSubmit('followup-form', (data, form) => {
  const name = cleanName(data, form);
  if (!name) return;
  tasks.push({ name, date: data.date, channel: data.channel, done: false });
  save('jashaan-demo-followups', tasks);
  form.reset();
  renderTasks();
});

onSubmit('campaign-form', (data) => {
  const visitors = Number(data.visitors);
  const conversions = Number(data.leads);
  const spend = Number(data.spend);
  const out = byId('campaign-result');
  if (conversions > visitors) {
    out.textContent = 'Leads cannot exceed visitors.';
    return;
  }
  const rate = (conversions / visitors * 100).toFixed(2) + '% conversion rate';
  const cost = conversions ? currency.format(spend / conversions) + ' per lead' : 'Cost per lead is unavailable with zero leads';
  out.textContent = rate + ' · ' + cost + '.';
});

addOptions(filter);
filter.addEventListener('change', renderLeads);
renderLeads();
renderTasks();
