# AI Usage and Attribution

For complete transparency regarding my workflow over this 48-hour sprint: I did utilize AI tools (specifically ChatGPT/Gemini) as a developer assistant, but strictly as a supplementary tool rather than a core architect. 

As a developer, my philosophy is that AI is fantastic for accelerating tedious tasks, but the actual problem-solving, system design, and business logic must always come from the human engineer. 

Here is a detailed breakdown of how work was distributed on this project:

### What I Designed and Coded Manually:
1. **System Architecture:** The decision to use a decoupled Vite React frontend and an Express/Node.js backend was entirely my own. 
2. **Database Schema:** I manually designed the relational mapping in PostgreSQL. I specifically architected the `consultations` join table to act as a secure bridge between the `users` and `recordings` tables to enforce data privacy.
3. **Backend API Logic:** I wrote the Express routes, configured the CORS policies, and integrated the `pg` database connection pool. 
4. **State Management & Integration:** Hooking up the React frontend to the Express backend using `useEffect` and handling the asynchronous data flow (including error catching) was coded by hand.
5. **Custom Audio Player Logic:** The complex React state synchronization required to make the custom UI slider control the native HTML5 audio element was a tricky problem that I debugged and implemented manually.

### Where I Leveraged AI:
1. **CSS and Styling Boilerplate:** I used AI heavily to speed up writing Tailwind CSS utility classes. For example, when I knew I wanted a "glowing gradient background," I would prompt the AI to generate the exact Tailwind classes (`bg-indigo-600/10 blur-[100px]`), saving me from repeatedly checking the Tailwind documentation.
2. **Mock Data Generation:** Before I built the PostgreSQL backend, I needed dummy data to test my UI layouts. I used AI to quickly generate realistic-looking JSON arrays for `MOCK_SESSIONS` and `MOCK_RECORDINGS`.
3. **Regex and Date Formatting:** I used AI as a quick reference for writing date formatting functions (like converting ISO strings to readable `MMM dd, yyyy` formats) and checking standard boilerplate configurations for Vite and TypeScript.

In summary, the core brain of the application—the database, the routing, the secure file upload handling via `multer`, and the structural logic—was entirely human-driven. The AI acted as my "junior assistant" to help me type out repetitive CSS and boilerplate faster, allowing me to comfortably hit the 48-hour deadline without sacrificing the quality of the architecture.
