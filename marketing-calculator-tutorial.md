# Build a Marketing Calculator with Vanilla JavaScript

By Jashandeep Jaswal

This tutorial walks through the Marketing Calculator demo. It takes visitor count, lead count, and campaign spend in USD, then calculates conversion rate and cost per lead.

[Try the live calculator](https://jashanonline.github.io/jashaan/#calculator) · [HTML](./index.html) · [JavaScript](./app.js)

## 1. Collect and validate campaign inputs

Open the live demo or download the repository and open `index.html`. In the Marketing Calculator section, the `campaign-form` form uses required number inputs. Visitors must be at least one. Leads and spend can be zero. Spend accepts cents through `step="0.01"`.

Native form validation covers missing fields, minimums, and step constraints. JavaScript handles the relationship between fields: this demo treats a lead as a converted visitor, so leads cannot exceed visitors. The shared `onSubmit` helper uses `FormData`, and the calculator converts the resulting strings to numbers with `Number()`.

## 2. Calculate the two metrics

| Metric | Formula | Example with 250 visitors, 20 leads, and $150 spend |
| --- | --- | --- |
| Conversion rate | Leads ÷ visitors × 100 | 8.00% |
| Cost per lead | Spend ÷ leads | $7.50 |

A campaign with zero leads has a 0.00% conversion rate. Its cost per lead is unavailable because there is no lead count to divide by. When the form contains more leads than visitors, the handler shows a clear message and returns before calculating either metric.

## 3. Format and display the result

This excerpt from the calculation shows where formatting happens:

```javascript
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

const rate = (conversions / visitors * 100).toFixed(2) + '% conversion rate';
const cost = conversions
  ? currency.format(spend / conversions) + ' per lead'
  : 'Cost per lead is unavailable with zero leads';

out.textContent = rate + ' · ' + cost + '.';
```

The numeric values remain numbers until the display step. The rate is shown to two decimal places, and the browser's currency formatter adds the USD symbol and cents. The result goes into an `output` element with `aria-live="polite"`, so assistive technology can announce changes without moving focus to the result. Calculations run in the browser and are not saved by the demo.

## 4. Test the boundary cases

| Visitors | Leads | Spend | Expected result |
| --- | --- | --- | --- |
| 250 | 20 | 150.00 | 8.00% and $7.50 per lead |
| 100 | 0 | 50.00 | 0.00% and cost per lead unavailable |
| 20 | 5 | 0.00 | 25.00% and $0.00 per lead |
| 10 | 11 | 50.00 | Leads cannot exceed visitors |
| 0 | 0 | 50.00 | The visitors field fails validation |

For a larger version, extract the calculation into a pure function that returns numeric results or a validation error. That makes it possible to test the formulas independently from the form and currency formatting.
