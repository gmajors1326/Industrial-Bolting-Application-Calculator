# The Torq King

A production-quality web application that digitizes a legacy slide-rule torque calculator for industrial bolting applications.

## Version 1: Table-Driven Replica

Version 1 replicates the printed torque calculator card exactly using a data table. No physics formulas are used—all values are read from seeded data files.

### Features

- **Deterministic Table Lookup**: Torque values are read directly from `data/torqueTable.seed.json`
- **50% Yield Strength**: Fixed at 50% yield (locked for V1)
- **Unit Conversions**: Automatic conversion between ft-lbs and N·m
- **Input Validation**: Zod schema validation ensures data integrity
- **Traceability**: All results show source table and assumptions
- **Professional UI**: Clean, high-contrast industrial design, mobile-friendly
- **Copy Results**: One-click copy of formatted results with all assumptions

### Data Files

All data is seeded from the legacy torque calculator card:

- `data/studSizes.seed.json` - Available stud sizes
- `data/lubricants.seed.json` - Lubricant types with coefficient of friction (f) values
- `data/torqueTable.seed.json` - Torque values (ft-lbs) for each stud size + lubricant combination

**Important**: These files are clearly labeled as "seeded from legacy card" and can be replaced later when formula-driven calculations are added.

### Current Data

- **Stud Size**: 1-1/4" (UNC-8 thread pitch, heavy hex nut)
- **Lubricants**: 8 types with f values ranging from 0.067 to 0.40
- **Yield**: 50% (locked)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deployment to Vercel

This Next.js app is ready to deploy to Vercel with zero configuration.

### Quick Deploy

1. **Push your code to GitHub/GitLab**
2. **Go to [vercel.com](https://vercel.com)** and sign in
3. **Click "Add New..." → "Project"**
4. **Import your repository**
5. **Click "Deploy"** (settings are auto-detected)

Vercel will automatically:
- Detect Next.js framework
- Configure build settings
- Deploy to production
- Provide a URL like `https://the-torq-king.vercel.app`

### Automatic Updates

Every push to your `main` branch triggers an automatic deployment.

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## Updating Seed Data

To update the seed data:

1. Edit the JSON files in the `data/` directory
2. Ensure the data matches the Zod schemas in `lib/schema.ts`
3. The app will validate the data on load (fails loudly in development)

Example: To add a new stud size, add an entry to `data/studSizes.seed.json` and corresponding torque values in `data/torqueTable.seed.json`.

## Version 2: Formula-Driven Extensions

The architecture is designed to support V2 enhancements without refactoring:

### Planned Features

- **Formula Mode**: Physics-based torque calculations for any yield percentage
- **Multiple Yield %**: Support for 50%, 75%, 90% yield (not just 50%)
- **Bolt Grades**: Support for different bolt material grades (ASTM, SAE, etc.)
- **Extended Stud Sizes**: More stud sizes beyond 1-1/4"

### Architecture Notes

- `lib/torque.ts` - The `getTorqueFtLbs()` function is designed to accept `yieldPercent` (currently enforced at 50% for V1)
- `lib/units.ts` - Unit conversion utilities are already in place
- Data validation with Zod ensures type safety when extending schemas
- Component structure allows adding new input fields without breaking existing functionality

### Migration Path

When implementing V2:

1. Extend `TorqueTableDataSchema` to support formula parameters
2. Modify `getTorqueFtLbs()` to check for formula mode vs. table mode
3. Add formula calculation functions in `lib/torque.ts`
4. Update UI to allow yield % selection (remove "locked" badge)
5. Add bolt grade selector if needed

The existing table-driven lookup will remain as a fallback or for specific legacy data sets.

## Technical Stack

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS** (styling)
- **Zod** (schema validation)

## Project Structure

```
/
  app/
    layout.tsx          # Root layout
    page.tsx            # Home page
    calculator/
      page.tsx          # Calculator page
  components/
    Header.tsx          # App header
    CalculatorCard.tsx  # Main calculator container
    InputsPanel.tsx     # Input controls
    ResultsPanel.tsx    # Results display
    AssumptionsPanel.tsx # Assumptions display
    DataTablePanel.tsx  # Expandable data table view
  data/
    torqueTable.seed.json    # Torque values table
    lubricants.seed.json     # Lubricant definitions
    studSizes.seed.json      # Stud size definitions
  lib/
    units.ts            # Unit conversion utilities
    torque.ts           # Torque lookup/calculation
    schema.ts           # Zod validation schemas
    format.ts            # Display formatting utilities
  styles/
    globals.css         # Global styles
```

## Assumptions & Warnings

The calculator displays the following assumptions:

- UNC-8 thread pitch
- Heavy hex nut
- Lubricant applied to threads AND nut faces
- Values based on 50% of yield strength

**⚠️ Warning**: Always verify against project specs, flange standards, and OEM procedure.

## License

Internal/professional use only.
# Industrial-Bolting-Application-Calculator
