# Real Estate Deal Analyzer

A free, browser-based calculator for comparing fix-and-flip, wholesale assignment and long-term rental scenarios. The tool is designed to make deal assumptions explicit, exportable and easy to audit. No account, API key, paid service or third-party dependency is required.

**[Use the free calculator online](https://lewisoviedo604-hash.github.io/real-estate-deal-analyzer/)**

## Run locally

With Python 3 installed, run `python3 -m http.server 8000` from the repository root and visit http://localhost:8000. Alternatively, serve the folder using any static HTTP server. The JavaScript modules require HTTP rather than opening the HTML file directly.

For automated tests, install Node.js 20 or newer and run `npm test`. No package installation is needed.

## What it calculates

- **Flip:** after-repair value (ARV), resale costs, total project cost, before-tax profit and return on cost.
- **Wholesale:** proposed assignment fee and end buyer's project cost and estimated profit after that fee.
- **Rental:** amortizing principal-and-interest payment, effective rent after vacancy, net operating income, cash flow, initial cash invested, cash-on-cash return, cap rate on purchase plus repair cost, and debt service coverage ratio (DSCR).
- Scenario stress test illustrates downside and upside changes in resale value, rent and rehabilitation costs.
- CSV export includes assumptions, calculated results and stress-test scenarios.

The bundled figures are fictional examples, not actual property listings, and the tool never fetches or verifies financial inputs.

## Methodology

All figures are US dollars and rates are percentages. Flip cost = purchase + renovation + purchase closing + holding/financing + resale costs. Profit = resale value less that cost. ROI = profit / project cost. The wholesale end buyer's cost also includes the assignment fee.

Rental effective rent = gross rent × (1 − vacancy rate). Monthly NOI = effective rent − monthly operating expense. Monthly cash flow = NOI − amortized mortgage principal and interest. Initial cash = down payment + renovation + purchase closing costs. Annual cash-on-cash = 12 × monthly cash flow / initial cash. Cap rate here uses purchase plus renovation cost as its denominator; it is not a cap rate on ARV. DSCR = monthly NOI / monthly principal-and-interest payment. Undefined ratios display N/A.

Enter property taxes, insurance, HOA fees, management and maintenance allowances in operating costs; enter financing expenses and carrying costs separately in the flip holding field. The rental loan is based on purchase price only, not renovation costs. The rental scenario assumes repair and closing costs are paid upfront; the tool does not model refinancing, income taxes, appreciation, or detailed draw schedules. Loan fees or reserves can be included in closing costs. Wholesale closing costs specific to the assignor are not modeled.

Results are scenario estimates, not valuations, loan quotes, tax advice or recommendations to transact. Verify all assumptions independently.

## Scenario stress test

The downside applies a 10% reduction to ARV and monthly rent and a 15% increase to renovation costs. The upside applies the reverse. These illustrative scenarios are not predictions or confidence intervals; other inputs stay fixed.

## Contributing

Bug reports, formula corrections with test cases, accessibility fixes and documentation are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). This repository contains no real client information or proprietary deal records.

## License

MIT. See [LICENSE](LICENSE).
