# File Uploader

A simple file uploader and processor mockup built with React and Next.js.

## Features

- Multi-step form for file upload and processing.
- File management with add and delete functionalities.
- Loading state simulation.
- It follows the design shown in the provided [Figma link](https://www.figma.com/design/Kr0GhUpKIoslPtkFipPQQP/sample-uploader?node-id=0-1&t=kBnoCBT55rZalLug-1).

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone 
    ```

1. **Navigate to the project directory**
   ```bash
   cd your-repo-name
   ```

1. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

1. **Run the aplication**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

1. **Access the application**
   Open your browser and navigate to `http://localhost:3000` to see the app in action.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

### Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### Available Scripts
In the project directory, you can run:
- `npm run dev` or `yarn dev`: Runs the app in development mode.
- `npm run build` or `yarn build`: Builds the app for production.
- `npm start` or `yarn start`: Starts the production server after building the app

## Implementation Details

- The app is structured using as a SPA with a container main component that transitions between the different steps of the proposed flow.
- In terms of styling, it was decided to use Tailwind CSS for rapid UI development and ease of customization.
- Regarding the state manegement, it was decided against the use of expansive tools like Redux or Zustand, given the limited scope of the application. All state management is handled using React's built-in `useState` and `useEffect` (for side-effects) hooks. Since the state requirements are straightforward and confined to a few components, React's native state management capabilities are sufficient to maintain clarity and simplicity in the codebase; nonetheless, there is a couple of instances where to prop drilling happened as as result of this decision. If this flow were to be expanded in the future, it would be advisable to consider implementing a more robust state management solution (such as Redux or Context API) to also handle all of the proper needs that would arise from a more complex application.
- Several reusable components were created to encapsulate specific functionalities and UI elements, such as the file uploader, different action buttons, and loading indicator. This modular approach enhances code maintainability and reusability across the application.
