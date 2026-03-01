# **App Name**: Performance Insight

## Core Features:

- Component Selection & Input: Interactive search-enabled dropdowns for CPU and GPU selection, along with input fields for Resolution and RAM to customize the bottleneck analysis.
- Advanced Options Toggle: A button to reveal additional input parameters for more granular control over the bottleneck calculation.
- Mock Hardware Database: An internal, mock database containing predefined CPU and GPU scores to facilitate local bottleneck calculations.
- Bottleneck Calculation Engine: Calculates the bottleneck percentage using mock scores from selected CPU and GPU components, along with resolution and RAM.
- Dynamic Result Display: Presents the calculated bottleneck result with clear percentages and corresponding color-coded indicators (green, orange, red) based on the degree of the bottleneck.
- AI Performance Insight Explanations: A generative AI tool that provides detailed, personalized explanations of the bottleneck's implications for specific usage scenarios (gaming, productivity, streaming) and offers actionable recommendations.
- Specs Lookup Guide: An integrated card providing step-by-step instructions on how users can check their laptop specifications using built-in system tools like Task Manager.

## Style Guidelines:

- Overall dark theme with a deep, subtle blue-grey background (#191B1E) to establish a clean, technical aesthetic.
- Primary accent color: A bright, electric blue (#3388FF) used for interactive elements, highlights, and key information, signifying precision and modernity.
- Secondary accent color: A refreshing cyan (#33B3CC) for subtle emphasis, supporting the primary blue without overpowering it.
- Card backgrounds are set to a very dark slate (#0F172A, Tailwind CSS Slate-900 equivalent) to provide contrast against the background.
- Primary text color: White for maximum readability against dark backgrounds, adhering to the user's specification.
- Headline and body text font: 'Inter' (sans-serif), chosen for its modern, neutral, and highly readable characteristics, suitable for a technical application.
- Utilize modern, outline-style icons from the Lucide-react library to maintain a clean and consistent visual language throughout the application.
- Main content centered within the viewport, utilizing card-based containers for logical grouping of inputs, information, and results, adhering to a responsive design pattern.
- Subtle hover effects on interactive elements and smooth transitions for data updates to provide visual feedback and enhance the user experience without distraction.