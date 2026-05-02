# Journey Builder React Coding Challenge

This project implements the Avantos challenge requirements using React, Vite, TypeScript, and shadcn/ui primitives.

## What is implemented

- Fetches graph data from `action-blueprint-graph-get` on the provided mock server.
- Renders forms from the graph in a list selector.
- Supports prefill mapping view/edit/clear for each target form field.
- Source picker includes:
  - Direct dependency form fields
  - Transitive dependency form fields
  - Global data fields
- Extensible provider architecture for adding new source types without changing core UI flow.
- Tests for DAG traversal, provider composition, state reducer, and prefill panel interactions.

## Tech stack

- React + TypeScript
- Vite
- TanStack Query
- Vitest + React Testing Library

## Local setup

### 1) Start the mock server

From `../frontendchallengeserver`:

```bash
npm install
npm start
```

This runs on `http://localhost:3000`.

### 2) Start this app

From this directory:

```bash
npm install
cp .env.example .env
npm run dev
```

Open the app URL shown by Vite.

## Commands

```bash
npm run dev
npm run lint
npm run test
npm run build
```

## Architecture

- API adapter:
  - `src/api/graph.ts`
- Domain models:
  - `src/types/domain.ts`
- DAG traversal:
  - `src/domain/graphTraversal.ts`
- Source provider framework:
  - `src/domain/sourceProviders/types.ts`
  - `src/domain/sourceProviders/index.ts`
- Built-in providers:
  - `directFormFieldsProvider`
  - `transitiveFormFieldsProvider`
  - `globalDataProvider`
- Prefill state:
  - `src/state/prefillState.ts`
- UI composition:
  - `src/components/forms/FormSelector.tsx`
  - `src/components/prefill/PrefillPanel.tsx`
  - `src/components/prefill/SourcePickerDialog.tsx`

## How to add a new prefill source provider

1. Create a provider module under `src/domain/sourceProviders/`.
2. Implement the `SourceProvider` contract:

```ts
export type SourceProvider = {
  id: string
  label: string
  getOptions: (context: SourceProviderContext) => SourceOption[]
}
```

3. Return options in the canonical `SourceOption` shape.
4. Register the provider in `sourceProviders` inside `src/App.tsx`.

No changes are required in `PrefillPanel` or `SourcePickerDialog` as long as the provider follows the contract.


