# Digital Clock

A browser clock built with React and Tailwind CSS. It displays your device's local time in 24-hour format and updates every second.

## Run locally

With Node.js 24 and npm installed, run these commands from the project folder to install the dependencies and start the app.

```sh
npm install
npm run dev
```

Open the URL printed in the terminal, usually `http://localhost:5173`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run lint` | Checks the code with ESLint. |

## How it works

[`src/App.jsx`](src/App.jsx) reads the current time with JavaScript's `Date` API and stores it in React state. An interval refreshes the state each second, and the component clears the interval when it unmounts. Each time value is padded to two digits before it is displayed.
