# advance-form-signals

Practice project for Angular 21 signal-based forms, using an animal dataset as sample data.

Status: early. Data model and loading service are done; the form/dashboard UI is not built yet.

## What exists

- `interface/animals.ts`: typed model with enums for diet, social structure, conservation status, family
- `service/data-extractor.ts`: loads the JSON and maps it to the fields the form will use
- `dashboard/`: empty component, not routed
- Tests: Vitest (default Angular 21 setup)

## Run

```bash
npm install
npm start
npm test
```

## Known issues

- Service reads `assets/data/animals.json`, but the file is at `src/app/assets/animals.json`. Move it to `public/data/animals.json` or fix the path.
- `app.html` is still the CLI placeholder.
- Raw CSV is committed next to the JSON; keep one.
