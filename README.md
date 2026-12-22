# AUTONOMOUS AI TEAM

A human-governed autonomous AI organization dashboard.

## Current status
- Responsive frontend prototype.
- Proposal review screen with approve / request changes / reject demo interactions.
- Project execution is intentionally not connected.
- Decisions currently use browser localStorage and are **not secure or authoritative**.

## Safety rules planned for production
1. No project execution before a proposal is explicitly approved.
2. Approval must be verified on the server, not trusted from browser state.
3. Approval only authorizes internal work within the proposal's scope and budget.
4. Publishing, contacting people, spending money, or running real-world experiments require separate approval each time.
5. Add pause/stop controls, audit logs, budget limits, and task limits before enabling agents.

## Run locally
Open `index.html` in a browser, or deploy this repository as a static site.

## Next engineering steps
1. Connect a server-side database and authenticated administrator access.
2. Implement proposals and approval records on the server.
3. Enforce the approval gate in every task-execution endpoint.
4. Connect an AI provider through server-side secrets.
5. Add scheduled research and durable task orchestration only after safety checks are tested.

**Important:** This repository is currently a UI prototype, not an autonomous AI service. No AI agents run and no external actions are performed.
