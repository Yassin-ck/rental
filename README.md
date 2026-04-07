# Club Rent Collection Website

A simple website to track rent payments for the club using Firebase for shared data storage.

## Features
- Admin login (username: admin, password: legends)
- Viewer login (username: legends, password: legends)
- Select year and month to view/edit payments (admin only)
- Mark members as paid/not paid (admin only)
- View summary: total needed, people paid, amount collected, selected period
- Data stored in Firebase Firestore (shared across devices)
- Toast notifications for feedback (no intrusive alerts)
- Separate Firebase configs for dev and prod environments
- Mobile-friendly dark glassmorphism UI

## Setup Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create two projects: one for dev, one for prod.
3. Enable Firestore Database in both.
4. Go to Project Settings > General > Your apps > Add Web App for each.
5. Copy the config objects.
6. In `script.js`, replace `firebaseConfigDev` with your dev config and `firebaseConfigProd` with your prod config.
7. Set Firestore rules to allow read/write (for demo, use: `allow read, write: if true;` in Rules tab).

The app automatically uses dev config on localhost/127.0.0.1/github.io, and prod config elsewhere.

## Hosting on Netlify/Firebase
1. Zip the `club` folder.
2. Go to [netlify.com](https://netlify.com) or Firebase Hosting, sign up/login.
3. Deploy the zip file.
4. Your site will be live with prod Firebase config.

## Usage
- Open the site.
- Login with admin / legends (admin access) or legends / legends (viewer access).
- Select the year and month (defaults to current).
- Check/uncheck members who have paid (admin only).
- View the summary at the bottom showing the selected period.
- Changes are saved to Firebase automatically (admin only).
- Feedback shown via toast notifications (no alerts).

## Members
- hani
- Shafeeque
- yassin
- najeeb
- baduru
- fahid
- siyad
- basil
- kuttu
- shuhab
- mishal
- fawaz
- bavutty
- babu
- chuttu
- shamsu
- iqbal
- nihal
- muhammed
- Irfad
- Salman

Monthly rent: $100