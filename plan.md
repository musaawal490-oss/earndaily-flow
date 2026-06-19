# EARNDAILY Mobile App Implementation Plan

Build a modern, green-and-white themed mobile web application called EARNDAILY. The core mechanic is a mandatory 5-second "Loading" screen for every navigation and significant action.

## Scope Summary
- **Visuals**: Green-and-white modern UI, mobile-friendly.
- **Navigation**: Splash screen -> Auth -> Dashboard -> Menu-driven subpages.
- **Universal Loading**: A global interceptor/wrapper that enforces a 5-second delay with a specific "Loading..." UI for every navigation event and button tap.
- **Pages**: Splash, Login, Signup, Dashboard, Tasks, Earnings, Withdraw, Profile, Upgrade, Payment Info.

## Non-Goals
- Real backend/database persistence (client-side state only).
- Actual payment processing (mock flow only).
- Real authentication (mock login/signup).

## Assumptions & Open Questions
- **Assumption**: "Every button tap" refers to primary actions and navigation.
- **Assumption**: Account balance and user data can be stored in `localStorage`.
- **Question**: Should the 5-second delay be skippable? (The prompt implies "must display... for exactly 5 seconds", so it will be non-skippable).

## Affected Areas
- **Global UI**: New `LoadingOverlay` component and `NavigationProvider` to handle the 5-second delay logic.
- **Routing**: `react-router-dom` implementation with a custom "delayed navigation" hook.
- **Theme**: Update `index.css` or Tailwind config for the green-and-white theme.

## Ordered Phases

### Phase 1: Foundation & Theme
- Configure Tailwind colors for the EARNDAILY green theme.
- Set up `react-router-dom` and a basic layout wrapper.
- Deliverables: Theme configuration and basic routing structure.

### Phase 2: Universal Loading System
- Create a `LoadingOverlay` component (Logo, spinner, "Loading, please wait...", green progress bar).
- Implement a `useDelayedNavigate` hook and a global state to trigger the overlay for 5 seconds before completing transitions.
- Deliverables: Functional global loading interceptor.

### Phase 3: Splash & Auth Pages
- **Splash Screen**: 5-second initial loading with logo.
- **Auth**: Simple Login and Sign Up forms.
- Deliverables: Splash, Login, and Signup screens.

### Phase 4: Core Dashboard & Navigation
- **Dashboard**: Layout with balance display and Menu button.
- **Menu/Sidebar**: Links to all sections (Tasks, Earnings, etc.).
- Deliverables: Main navigation hub and layout.

### Phase 5: Feature Pages
- **Withdraw**: Form for bank details + submission loading.
- **Upgrade/Payment**: Pricing plan and static payment info page.
- **Static Lists**: Tasks, Earnings, Profile.
- Deliverables: Complete page set with functional mock transitions.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the theme, global loading mechanism, and all UI pages.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-5
- **Scope:** Complete EARNDAILY frontend implementation.
- **Files:** `src/App.tsx`, `src/index.css`, `src/components/*`, `src/pages/*`.
- **Depends on:** none
- **Acceptance criteria:** 
    - App starts with a 5-second splash.
    - EVERY navigation/button click triggers a 5-second loading screen with EARNDAILY logo and progress bar.
    - Green-and-white modern mobile theme.
    - All pages (Withdraw, Upgrade, Payment Info, etc.) are accessible and look as described.
    - "Smartcash Bank" payment info is correctly displayed on the final page.
