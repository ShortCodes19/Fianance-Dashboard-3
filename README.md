# Finance Dashboard
 
A simple personal finance dashboard for recording income and expenses. It provides an at-a-glance view of your total balance, income, expenses, and transaction history.
 
**Live demo:** [finance-dashboard-hassan](https://finance-dashboard-hassan.vercel.app/)
 
## Features
 
- Add income and expense transactions with a description, amount, category, and date
- Edit existing transactions; the form populates with the selected transaction's details
- Delete transactions
- View total income, total expenses, and current balance
- Balance color states: green for a positive balance, red for a negative balance, and gray when the balance is zero
- Filter transactions by category and sort them by newest/oldest or highest/lowest amount
- Persist transactions in the browser with `localStorage`
- Responsive interface styled with Tailwind CSS
 
## Tech stack
 
- React 19
- Vite
- Tailwind CSS
 
## Getting started
 
### Prerequisites
 
Install [Node.js](https://nodejs.org/) 18 or newer.
 
### Installation
 
```bash
npm install
```
 
### Run locally
 
```bash
npm run dev
```
 
Vite prints the local URL to open in your browser (typically `http://localhost:5173`).
 
### Create a production build
 
```bash
npm run build
```
 
The optimized build is generated in `dist/`.
 
### Preview the production build
 
```bash
npm run preview
```
 
## Data storage
 
Transactions are stored only in the current browser's `localStorage` under the key `transactions`. Clearing browser site data will remove them.
 
## Available scripts
 
| Command           | Purpose                                       |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the development server with hot reload. |
| `npm run build`   | Create a production build.                    |
| `npm run preview` | Serve the production build locally.           |
| `npm run lint`    | Run ESLint checks.                            |
 
