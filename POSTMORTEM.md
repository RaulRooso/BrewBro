# BrewBro – Project Post-Mortem

## Project Overview

**BrewBro** is a modular homebrewing calculator and monitoring platform concept.  
The project was developed as a **collaborative school project** under the supervision of **Raul Rooso**.

The original vision was to create a full-featured brewing assistant, but within the scope of this project the focus shifted toward **UI design and structural groundwork** rather than a complete working application.

---

## Original Vision & Goals

The initial plan for BrewBro included:

- A full recipe calculation engine (OG, FG, ABV, IBU, EBC, etc.)
- Ingredient databases (malts, hops, yeasts, additives)
- Persistent storage via SQLite
- API-driven architecture with Express.js
- Future IoT and automation support

Due to time and scope constraints, **only parts of this vision were implemented**.

---

## Planned Tech Stack (Conceptual)

| Component | Technology |
|---------|-----------|
| Language | JavaScript |
| Backend | Express.js (planned) |
| Database | SQLite (planned) |
| Frontend | Vanilla JavaScript (UI only) |
| Calculation Logic | Modular JS files; unit tests via Node.js scripts |

> ⚠️ Note: Backend, database, and calculation logic were **not fully implemented** during this project phase.

---

## What Was Actually Implemented

### UI Prototype (Vanilla JS, HTML, CSS)

The implemented result is a **static, interactive UI prototype** that visually represents how BrewBro would function, without real data processing or persistence.

Implemented elements include:

- Full application layout (left panel + main workspace)
- Recipe structure reflecting real brewing workflows
- Dynamic UI interactions (add/remove rows)
- Input fields and dropdowns for ingredients
- Navigation highlighting and layout behavior

The UI **does not**:
- Store data
- Perform brewing calculations
- Communicate with a backend
- Persist recipes or ingredients

### Modular Calculation Engine (Standalone Logic)

In addition to the UI prototype, a **separate modular brewing calculation engine** was implemented as an independent logic layer.

The calculation logic was designed to operate **without any UI dependency**, using plain JavaScript modules executed and tested in a Node.js environment. This allowed the brewing formulas to be developed, validated, and debugged independently from the frontend.

Implemented calculation modules include:

- Gravity calculations (OG, FG)
- Alcohol by volume (ABV – simple and accurate formulas)
- Hop bitterness (IBU using Tinseth formula)
- Color calculations (MCU, SRM, EBC)
- Yeast attenuation effects

The calculator follows a **clear separation of concerns**:
- UI handles user input and presentation
- Calculation logic processes validated data
- Each calculation area is isolated in its own module

This structure makes the system:
- Testable
- Maintainable
- Easily integrable into a future backend or API

#### Technical Insights

- Separating calculation logic into standalone modules simplifies testing and debugging
- Using a consistent unit system (SI units) is critical for reliable scientific calculations
- Missing or incomplete input data must be handled with safe default values to avoid invalid results
- Incremental testing with real sample data helps reveal hidden assumptions in formulas
- Brewing calculations require domain knowledge, not just programming correctness
- Console-based testing is an effective way to validate logic before UI integration

---

## Challenges & Limitations

- No backend integration
- No real ingredient database
- Calculation engine exists but is not yet connected to the UI
- UI-only logic may give the impression of functionality that is not yet implemented
- Project scope exceeded available development time

---

## Key Learnings

- UI-first development helps clarify system requirements
- Separating UI from logic early prevents technical debt
- Complex domain software benefits from strong visual structure
- Vanilla JavaScript strengthened understanding of DOM manipulation
- Clear scope definition is critical in collaborative projects

---

## Future Work (Planned but Not Implemented)

If development continues, the next steps would be:

1. Connect UI inputs to real data models
2. Connect brewing calculation logic - currently, the brewing calculation logic exists as a standalone module, but is not yet wired to the UI.
3. Add persistent storage (SQLite or API)
4. Introduce user profiles and saved recipes
5. Integrate backend services and API calls
6. Improve calculation accuracy and domain depth (additional brewing formulas, validate calculations against real-world brewing software, expand ingredient metadata).

---
## Testing

### Testing Overview

Testing in BrewBro focused on validating the behavior of the **UI prototype**.  
Because backend functionality, data persistence, and calculation logic were not implemented during this project phase, testing was limited to **frontend DOM interactions**.

The goal of testing was to ensure that user-facing UI elements behave consistently and as intended.

---

### Testing Tools

The following tools were used for testing:

- **Jest** – JavaScript testing framework
- **JSDOM** – Virtual DOM environment for browser-like testing in Node.js

This setup allowed testing interactive UI behavior without the need for a real browser.

---

### What Was Tested

The implemented tests covered the following UI behaviors:

- “Add” buttons correctly insert new rows into recipe tables
- Dynamically added rows contain the required delete buttons
- Multiple recipe sections follow consistent interaction patterns

---

### Testing Results & Limitations

All implemented UI tests passed successfully, confirming correct behavior of dynamic elements.

Testing did **not** cover:
- Brewing calculation logic
- Backend services or APIs
- Database or persistent storage

These areas were outside the scope of the current project phase.

---

### Testing Learnings

- Automated testing is valuable even for UI-only prototypes
- Testing real HTML with JSDOM increases confidence in user-facing behavior
- Early testing provides a solid foundation for future feature development
