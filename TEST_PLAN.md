# Toolshop Test Plan

**Objective:** verify the main shopping flows through the UI and REST API.
**In scope:** login, registration, product search and filters, cart, checkout.
**Out of scope:** load testing, security testing, admin panel.
**Tools:** Playwright (JavaScript), GitHub Actions.
**Environment:** public demo site. Shared data may change.
**Pass criteria:** all tests pass in CI; failures are logged as bugs.

| ID | Scenario | Type | Status |
|----|----------|------|--------|
| TC01 | Valid and unknown-user login | UI | Automated |
| TC02 | Product search | UI + API | Automated |
| TC03 | Product list and unknown product | API | Automated |
| TC04 | Token and no-token profile access | API | Automated |
| TC05 | Registration | UI + API | Planned |
| TC06 | Cart add, update, remove | UI + API | Planned |
| TC07 | Checkout | UI | Planned |
