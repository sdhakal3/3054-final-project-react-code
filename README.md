# The Orchestra and Music Theory (Project 6 - React)

React + Vite rewrite of Project 5 (same Firebase project).

## Run it
    npm install
    npm run dev

## Build and deploy
    npm run build
Copy everything inside `dist/` (index.html, assets, img) into the `10` folder of your github.io repo.
The app uses a HashRouter and relative paths (`base: './'`) so it works from that sub folder.

## Routes
| Path          | Page          | Needs login |
|---------------|---------------|-------------|
| `#/`          | Home          | no          |
| `#/login`     | Login/Sign up/Log out/Change password | no |
| `#/choices`   | Two step process (data from Firebase `families`) | yes |
| `#/extra-info`| Extra Info    | yes         |
| `#/contact`   | Contact Us (saved to Firebase `contactMessages`) | yes |
