
# InsightPilot AI

An AI-powered conversational analytics assistant that connects to Microsoft Power BI semantic models, generates DAX queries from natural-language questions, and explains insights using real business data.

## Problem Statement

Business users often struggle to investigate Power BI dashboards independently. Writing DAX queries and extracting meaningful insights can require technical expertise and analyst support.

## Solution

InsightPilot AI aims to let users ask business questions in natural language and receive data-grounded answers from an authorized Power BI semantic model.

## Key Features

- Natural-language business questions
- Power BI semantic model integration
- AI-assisted DAX generation
- DAX query validation
- Execution against real Power BI data
- Evidence-backed insight explanations
- Automatic data visualizations
- Conversation history

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express, TypeScript |
| Authentication | Microsoft MSAL |
| Data integration | Power BI REST API |
| AI | Ollama |
| Visualization | Recharts |
| Validation | Zod |
| Testing | Vitest |

## Architecture

React Frontend → Express API → Authentication → DAX Generation → Query Validation → Power BI REST API → Result Processing → AI Explanation → Visualization

## Security Principles

- Never commit credentials, tokens, or secrets.
- Use environment variables for configuration.
- Validate generated DAX before execution.
- Restrict queries to approved semantic model objects.
- Respect Power BI permissions and row-level security.
- Limit query size and execution time.

## Project Status

**Status: Planning and initial development.**

Features listed above describe the intended product. They are not claims that the functionality has already been implemented or tested.

## Planned Development

1. Establish the TypeScript project structure.
2. Build the Express backend.
3. Configure Microsoft authentication.
4. Connect to Power BI semantic models.
5. Implement safe DAX generation and validation.
6. Build the React conversational interface.
7. Add visualizations and evidence-backed explanations.
8. Test and document the application.

## License

This project is licensed under the MIT License.
