# Performance Insight - Bottleneck Calculator

This is a professional-grade PC Bottleneck Calculator built with Next.js 15, Tailwind CSS, and Genkit AI.

## Features
- **Dynamic Calculation**: Real-time bottleneck analysis for 50+ popular CPUs and GPUs.
- **Resolution Scaling**: Adjusts impact based on 1080p, 1440p, or 4K targets.
- **AI Deep Analysis**: Optional Gemini-powered reports for architecture-specific hardware advice.
- **Responsive Design**: Fully optimized for mobile and desktop using ShadCN UI.

## Deployment Instructions

To deploy this application to the web, follow these steps:

### 1. Create a Firebase Project
Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project named `Performance Insight`.

### 2. Push Code to GitHub
Ensure your local changes are committed and pushed to a GitHub repository.

### 3. Set Up App Hosting
1. In the Firebase Console, navigate to **App Hosting** in the left sidebar.
2. Click **Get Started** and connect your GitHub account.
3. Select the repository and the branch (e.g., `main`).
4. Follow the wizard to complete the setup.

### 4. Configure Environment Variables
If you want to use the AI Analysis feature:
1. Go to the **App Hosting** settings for your backend.
2. Navigate to the **Environment Variables** tab.
3. Add a new variable:
   - **Key**: `GOOGLE_GENAI_API_KEY`
   - **Value**: Your Gemini API Key from [Google AI Studio](https://aistudio.google.com/).
4. Trigger a new rollout to apply the changes.

## Development
To run the project locally:
```bash
npm install
npm run dev
```
Open [http://localhost:9002](http://localhost:9002) in your browser.
