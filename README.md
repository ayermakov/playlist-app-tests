# Playlist App Automated UI Tests

This repository contains automated functional tests for the Playlist App using Playwright and JavaScript.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd playlist-app-tests
   ```

2. **Run npm install**
   ```bash
   npm install
   ```

3. **Install chromium**
   ```bash
   npx playwright install chromium
   ```

4. **Run tests in headed mode**
   ```bash
   npm run test:headed
   ```

5. **Reporting**
   To show the report run:
   ```bash
   npx playwright show-report
   ```

6. **How to run a single test**
   ```bash
   npx playwright test tests/playlist.spec.js -g "Search Functionality: Filter available tracks"
   ```
   "Search Functionality: Filter available tracks" can be replaced with another test name. To run it in headed mode add '--headed'.