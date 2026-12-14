
# InsightPilot AI — System Architecture

## 1. Overview

InsightPilot AI is a conversational analytics application that connects to authorized Microsoft Power BI semantic models.

Users submit business questions through a React interface. The backend uses AI to generate DAX queries, validates them, executes approved queries against Power BI, and returns evidence-backed insights.

## 2. Architecture Components

### Frontend — React + TypeScript

Responsibilities:
- Display the conversational interface.
- Accept natural-language questions.
- Show generated DAX queries.
- Display query results and visualizations.
- Maintain conversation history.

### Backend — Node.js + Express + TypeScript

Responsibilities:
- Handle frontend API requests.
- Manage application logic.
- Coordinate authentication and Power BI requests.
- Validate DAX queries.
- Process results and generate explanations.

### Authentication — Microsoft MSAL

Responsibilities:
- Authenticate users with Microsoft.
- Obtain delegated access tokens.
- Avoid storing credentials in source code.
- Respect the permissions of the signed-in user.

### AI Layer — Ollama

Responsibilities:
- Interpret natural-language questions.
- Generate DAX using available model metadata.
- Explain query results without inventing values.

### Power BI Integration

Responsibilities:
- Access authorized workspaces and semantic models.
- Retrieve model metadata where supported.
- Execute approved DAX queries through the Power BI REST API.
- Return actual query results.

### Visualization — Recharts

Responsibilities:
- Display appropriate charts.
- Use actual query results as chart inputs.
- Handle empty or unsuitable data.

## 3. Request Workflow

1. User enters a business question.
2. React sends the question to the Express backend.
3. Backend obtains the authorized semantic model metadata.
4. AI generates a candidate DAX query.
5. A validation layer checks the query.
6. Backend executes the approved query through Power BI.
7. Results are processed and checked.
8. AI generates an explanation grounded in those results.
9. React displays the explanation, DAX, and visualization.

## 4. Security Design

- Use delegated Microsoft authentication.
- Keep tokens and secrets outside GitHub.
- Validate generated DAX before execution.
- Use an allowlist of approved model objects.
- Restrict query complexity and result size.
- Never bypass Power BI permissions or row-level security.
- Treat AI-generated queries as untrusted input.

## 5. Important Integration Constraints

Actual Power BI integration depends on:
- An eligible Power BI account and workspace.
- Microsoft Entra application configuration.
- Required API permissions.
- Power BI tenant settings allowing Execute Queries.
- Appropriate semantic model permissions.

These requirements must be verified before claiming that live integration works.

## 6. Development Strategy

Development will proceed incrementally:

1. Project foundation.
2. Backend API.
3. Microsoft authentication.
4. Power BI connectivity.
5. DAX generation and validation.
6. Frontend implementation.
7. Testing and documentation.

## 7. Current Status

Architecture documented. Implementation and integration are pending verification.
