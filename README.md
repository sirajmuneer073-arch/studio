# Performance Insight - Bottleneck Calculator

This is a professional-grade PC Bottleneck Calculator built with Next.js 15, Tailwind CSS, and optimized static analysis.

## Features
- **Dynamic Calculation**: Real-time bottleneck analysis for 50+ popular CPUs and GPUs.
- **Resolution Scaling**: Adjusts impact based on 1080p, 1440p, or 4K targets.
- **Smart Static Analysis**: Built-in logic to provide hardware-specific tips without external APIs.
- **Responsive Design**: Fully optimized for mobile and desktop using ShadCN UI.

## How to Download the Code

To get this code on your local computer, follow these steps:

### Option 1: Using Git (Best Practice)
1. Initialize a git repository in this environment:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Create a new repository on [GitHub](https://github.com/).
3. Link and push your code:
   ```bash
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
   ```
4. On your local computer, run:
   ```bash
   git clone <your-repo-url>
   ```

### Option 2: Zipping the Project
If you have access to a terminal in this environment, run:
```bash
zip -r project.zip . -x "node_modules/*" ".next/*"
```
Then download the `project.zip` file using the file explorer.

## Local Development
Once downloaded to your machine:
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:9002](http://localhost:9002) in your browser.

## Deployment Instructions

### 1. Create a Firebase Project
Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.

### 2. Set Up App Hosting
1. In the Firebase Console, navigate to **App Hosting**.
2. Connect your GitHub repository.
3. Follow the wizard to complete the setup.

---
© 2024 Performance Insight. All hardware data is for estimation purposes only.
