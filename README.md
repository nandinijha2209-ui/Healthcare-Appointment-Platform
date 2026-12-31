# Healthcare Appointment Platform

## Overview
A simple web application where patients can search for doctors, view doctor details, book appointments, and check their bookings in a dashboard.

## Features
- Homepage with doctor search and quick booking link
- Doctor directory with 20+ mock doctors (name, speciality, fee, availability)
- Doctor detail view
- Appointment booking form
- Patient dashboard (Upcoming, Past, Cancelled status)
- Basic Login and Sign Up pages

## Tech Stack
- Frontend: HTML5, CSS3, JavaScript
- Design System (Minimal - Stage 2): Primary `#1F4E78`, Secondary `#2E5C8A`, Font `Helvetica / Arial`, Spacing `8px / 16px / 24px`
- Data: JSON mock data in `/data/doctors.json`
- Version Control: Git & GitHub (`main` and `develop` branches)

## Folder Structure
```
Healthcare-Appointment-Platform/
├── css/
│   └── style.css
├── js/
│   └── app.js
├── images/
│   └── .gitkeep
├── data/
│   └── doctors.json        # 22 mock doctors
├── index.html              # 1. Homepage
├── doctors.html            # 2. Doctor Directory
├── doctor-detail.html      # 3. Doctor Detail
├── booking.html            # 4. Booking Flow
├── dashboard.html          # 5. Patient Dashboard
├── login.html              # 6. Login (Auth)
├── signup.html             # Sign Up (Auth)
├── .gitignore
└── README.md
```

## Setup Steps
1. Clone this repository:
   ```bash
   git clone <https://github.com/nandinijha2209-ui/Healthcare-Appointment-Platform>
   cd Healthcare-Appointment-Platform
   ```
2. Switch to the `develop` branch for daily work:
   ```bash
   git checkout develop
   ```

## How to Run / View the Static Pages
- Option 1: Double-click `index.html` to open it in any browser.
- Option 2 (Recommended): Open the folder in VS Code and click **Go Live** (Live Server extension) so `fetch('data/doctors.json')` works properly.

## Branches
- `main` - production / final reviewed code
- `develop` - ongoing development work
