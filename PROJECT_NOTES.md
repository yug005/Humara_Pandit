# Project Notes: Consultation Recording Manager

### System Architecture
When approaching this assignment under a strict 48-hour deadline, my primary goal was to choose a tech stack that allowed for rapid iteration without sacrificing performance or scalability. I decided to build the frontend as a Single Page Application (SPA) using Vite and React. Vite's incredibly fast Hot Module Replacement (HMR) was a lifesaver for quickly dialing in the UI components and testing layout changes on the fly. 

For the backend infrastructure, instead of relying on a "Backend-as-a-Service" like Firebase or Supabase which abstracts too much away, I wanted to demonstrate my ability to build a custom API from scratch. I set up a Node.js and Express server to handle all the core business logic and routing. 

* **Storage & Uploads:** To handle the actual audio files, I integrated `multer` middleware into the Express routes. This allows the server to safely parse `multipart/form-data` from the React frontend and stream the audio files directly into a secure, local `uploads/` directory on the server.
* **Database:** For relational data mapping, I used a local PostgreSQL database, interfacing with it via the `pg` driver. The schema revolves around a `consultations` join table that cleanly links `astrologer_id` and `client_id`. This specific structure is critical for security—it ensures that when a client requests their recordings, the SQL query strictly filters by their unique ID, guaranteeing they can never access another client's private consultation.

### Technical & Design Choices
On the frontend, I utilized Tailwind CSS paired with Shadcn UI. I explicitly chose to avoid bulky, opinionated component libraries (like Material UI or AntDesign) because they often force you to fight their default styling. Shadcn, on the other hand, gives raw access to the underlying component code. 

This allowed me to heavily customize the design to match the requested "cosmic/spiritual" aesthetic. I spent a good amount of time carefully tweaking the dark mode theme—using `slate` and `zinc` base colors, layered with deep `indigo` glows and sharp `amber` accents—to give the platform a premium, trustworthy feel that fits the astrology niche.

### Database Schema Layout
To keep data normalized and efficient, the database is split into three core tables:
1. **Users:** Contains `id`, `role` (astrologer vs. client), `name`, and `email`.
2. **Consultations:** Contains `id`, `astrologer_id`, `client_id`, `date`, `duration`, and `status` (processing, ready, failed).
3. **Recordings:** Contains `id`, `consultation_id`, `file_url`, and `size_bytes`.

### Challenges Faced
One of the more interesting challenges was building the custom audio player. Instead of just throwing a standard `<audio controls>` tag on the screen (which looks clunky and ruins the premium UI), I built a custom player interface. I had to manually synchronize React state (`isPlaying`, `progress`) with the native HTML5 `Audio` element's event listeners (`timeupdate`, `durationchange`) to ensure the custom slider and play/pause buttons felt responsive and accurate.

### Future Scaling Ideas
While using `multer` for local file storage is perfect for getting this MVP up and running quickly, audio files consume storage rapidly. If I were taking this to production, my first architectural shift would be migrating the storage layer to AWS S3. 

To manage costs at scale, I would write a cron job (using a task scheduler like Trigger.dev) that runs a nightly database check. Any recording associated with a session older than 60 days would automatically be transitioned from standard S3 storage to cheaper AWS S3 Glacier tiers (cold storage). Additionally, I would eventually love to pipe the audio stream through the OpenAI Whisper API to automatically generate searchable text transcripts of the consultations.
