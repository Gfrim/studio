# AI-Assisted Proposal Refinement Tool

This is a Next.js application designed to help users draft, refine, and improve project proposals with the assistance of generative AI. It features a multi-step form that guides users through the proposal writing process, providing comprehensive feedback from Google's Gemini model upon completion.

## Features

- **Multi-Step Proposal Form:** Breaks down the proposal into logical sections: Overview, Problem & Solution, Impact, Technical Details, Team, and Milestones.
- **Dynamic Milestones:** Users can add, edit, and remove project milestones, each with a name, duration, description, deliverables, and budget.
- **AI-Powered Final Review:** Once the proposal is complete, a single click triggers a deep analysis from the AI, which evaluates the entire document against key criteria.
- **Holistic Health Score:** The AI provides an overall "Health Score" for the proposal, with a detailed breakdown for Clarity, Milestones, Technical Completeness, and Alignment.
- **Contextual AI Feedback:** Along with the scores, the user receives actionable suggestions and feedback on specific areas of the proposal.
- **Custom Guidelines:** Users can input specific RFP or challenge guidelines. The AI uses this context to provide more relevant feedback on alignment.
- **Responsive Design:** The interface is fully responsive and works seamlessly on both desktop and mobile devices.

## Tech Stack

- **Framework:** Next.js (App Router)
- **AI:** Google Gemini via Genkit
- **UI:** React, TypeScript, ShadCN UI, Tailwind CSS
- **Form Management:** React Hook Form & Zod

---

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later)
- [npm](https://www.npmjs.com/)
- A Google Gemini API Key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 1. Set Up Environment Variables

You'll need to provide your Gemini API key to the application. Create a new file named `.env` in the root of the project and add your key:

```sh
GEMINI_API_KEY="YOUR_API_KEY_HERE"
```

### 2. Install Dependencies

Install the necessary npm packages by running the following command in your terminal:

```sh
npm install
```

### 3. Run the Development Servers

This application requires two separate processes to run concurrently in development:

- The **Next.js frontend** application.
- The **Genkit** process for handling AI flows.

**Terminal 1: Start the Next.js App**

This command starts the web application on `http://localhost:9002`.

```sh
npm run dev
```

**Terminal 2: Start the Genkit Flows**

This command starts the Genkit development service and allows the frontend to communicate with your AI flows.

```sh
npm run genkit:watch
```

> **Note:** The `genkit:watch` command will automatically reload your AI flows when you make changes to the files in `src/ai/flows/`.

### 4. Open the Application

Once both servers are running, open your browser and navigate to [http://localhost:9002](http://localhost:9002) to start using the proposal refinement tool.
