# VolunSync: System Process Flow



This document outlines the core process flow of the VolunSync platform, from help request ingestion to mission completion and feedback.

## 1. High-Level Process Flow (Mermaid)

```mermaid
graph TD
    %% Roles
    Victim((Victim/User))
    AI{AI Engine}
    Admin[[Admin Dashboard]]
    Volunteer((Volunteer))

    %% Process
    Victim -- 1. Submit Help Request --> AI
    AI -- 2a. Multilingual Translation --> AI
    AI -- 2b. High-Precision Triage --> Admin
    
    Admin -- 3. AI Matching (Proximity + Skill) --> Volunteer
    Volunteer -- 4. Accept & Update Status --> Admin
    
    Volunteer -- 5. Complete Mission --> Victim
    Victim -- 6. Track Status & Rate --> Admin
    
    %% Styles
    style AI fill:#f96,stroke:#333,stroke-width:2px
    style Admin fill:#bbf,stroke:#333,stroke-width:2px
    style Victim fill:#dfd,stroke:#333,stroke-width:1px
    style Volunteer fill:#dfd,stroke:#333,stroke-width:1px
```

## 2. Detailed Action Steps

| Phase | Actor | Action |
| :--- | :--- | :--- |
| **Ingestion** | Victim | Submits request via web/mobile with location data. |
| **Analysis** | AI Engine | Translates Hindi/English, categorizes urgency, and extracts key needs. |
| **Dispatch** | Admin | Uses AI search to find the closest 10 volunteers with matching skills. |
| **Execution** | Volunteer | Receives task, navigates to location, and updates status in real-time. |
| **Closure** | Victim | Tracks the volunteer's progress and provides a rating upon completion. |

## 3. Technology Stack Mapping

*   **Frontend**: React (Vite), Tailwind CSS, Framer Motion (for smooth PPT-ready UI).
*   **Backend**: Node.js, Express, MongoDB.
*   **Intelligence**: Google Gemini (AI Triage & Translation), AI Distance Matching.
*   **Maps**: Leaflet/Google Maps API for location tracking.
