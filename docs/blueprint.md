# **App Name**: UnipAssist

## Core Features:

- Ticket Listing: Display a list of tickets with key details like title, category, priority, and status.
- Ticket Filtering: Allow users to filter tickets by category, status, and assigned technician.
- Ticket Creation/Editing: Enable users to create new tickets and edit existing ones.
- User Management: Provide a table to manage users (add, edit, activate/deactivate) with details like name, email, role, and status.
- Category Management: Allow admins to create, edit, and delete categories.
- Reporting Dashboard: Display charts showing ticket distribution by category, technician, and month, using Firestore aggregations.
- Intelligent Triage Tool: An AI-powered tool analyzes new ticket descriptions and suggests the most appropriate category and technician based on historical data and keywords. The tool decides when the current ticket content matches historical resolutions.

## Style Guidelines:

- Primary color: Deep sky blue (#42A5F5), conveys trust and efficiency.
- Background color: Very light blue (#F0F8FF). This provides a clean, unobtrusive backdrop.
- Accent color: Medium blue violet (#7953D2), emphasizes actions and interactive elements.
- Body and headline font: 'Inter', a sans-serif font for modern and neutral readability.
- Use a set of consistent, clear icons from a library like FontAwesome to represent categories and actions.
- Maintain a responsive layout with a fixed sidebar or topbar navigation and a dynamic content area.
- Use subtle transitions and animations to enhance user experience, such as fading in new content or highlighting selected items.