# Portfolio Website - Technical Documentation

## Project Overview
This project is an interactive, responsive portfolio website designed to showcase technical skills and completed software projects. The primary goal was to implement client-side interactivity using JavaScript, ensuring a seamless user experience across different devices.

## Core Features
*   **Dynamic Gallery:** Utilizes DOM manipulation to allow users to toggle between different project showcases and technical skill icons dynamically.
*   **Persistent Theme Toggle:** Implements a dark/light mode toggle that saves user preferences locally using the browser's `localStorage` API, ensuring the setting persists across page refreshes.
*   **Advanced Form Validation:** Includes custom JavaScript logic to validate contact form inputs, providing real-time error feedback for invalid email formats and insufficient message lengths.

## Technical Implementation
*   **Architecture:** The project follows a modular structure separating content (HTML), presentation (CSS), and behavior (JavaScript) to maintain clean code hierarchy.
*   **Event Handling:** Extensive use of `addEventListener` for click and submit events to facilitate reactive UI updates without page reloads.
*   **DOM Manipulation:** Employs precise element selection and modification techniques to update the gallery display based on user interaction.

## Setup Instructions
1.  **Clone the Repository**: Use `git clone <repository-url>` to download the source code.
2.  **Verify Assets**: Ensure all project images are correctly placed within the `/images` directory.
3.  **Run Locally**: Open `index.html` in any modern web browser to view the interactive features.