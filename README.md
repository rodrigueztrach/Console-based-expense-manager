# Expense Manager (CLI)

Console application written in TypeScript for logging expenses and querying totals, with persistence in a local `expenses.json` file.

## Installation

```bash
npm install
npm run build
```

## Usage

During development (without compiling), you can use:

```bash
npm run dev -- <command> [options]
```

Or after building (`npm run build`):

```bash
npm start -- <command> [options]
# or, if you link the bin globally:
expenses <command> [options]
```

### Available Commands

**Add an expense**

```bash
npm run dev -- add "Groceries" 45.50 -c Food
npm run dev -- add "Netflix" 12.99 --category Subscriptions
```

If `-c/--category` is not provided, "General" is used by default.

**List expenses**

```bash
npm run dev -- list
npm run dev -- list -c Food
```

**View the total**

```bash
npm run dev -- total
npm run dev -- total -c Subscriptions
```

**Summary by category**

```bash
npm run dev -- categories
```

**Delete an expense by ID**

```bash
npm run dev -- delete 3
```

**Help**

```bash
npm run dev -- --help
npm run dev -- add --help
```

## Project Structure

```
expense-manager/
├── src/
│   ├── index.ts     # CLI and command definitions
│   ├── storage.ts   # Reading/writing expenses.json
│   └── types.ts     # Expense interface
├── package.json
├── tsconfig.json
└── expenses.json    # Automatically created when the first expense is added
```

## Notes

- Data is saved in `expenses.json` in the directory from which you run the command.
- Amounts are validated: they must be positive numbers.
- Each expense automatically stores the date and time it was recorded.
