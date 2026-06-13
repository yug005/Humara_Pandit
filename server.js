import express from 'express';
import cors from 'cors';
import multer from 'multer';
import pkg from 'pg';
const { Pool } = pkg;
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + '-' + file.originalname)
  }
})
const upload = multer({ storage: storage })

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'yugYUG123',
  port: 5432,
});

// GET astrologer sessions
app.get('/api/astrologer/sessions', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT c.id, u.name as "clientName", c.date, c.duration, c.status, r.file_url as "audioUrl"
            FROM consultations c
            JOIN users u ON c.client_id = u.id
            LEFT JOIN recordings r ON c.id = r.consultation_id
            WHERE c.astrologer_id = 'astro-1'
            ORDER BY c.date DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// GET client recordings
app.get('/api/client/recordings', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT r.id, u.name as "astrologerName", c.date, c.duration, r.file_url as "audioUrl"
            FROM recordings r
            JOIN consultations c ON r.consultation_id = c.id
            JOIN users u ON c.astrologer_id = u.id
            WHERE c.client_id = 'client-1'
            ORDER BY c.date DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// POST upload recording
app.post('/api/upload', upload.single('audio'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const consultationId = req.body.consultationId;
        const fileUrl = `http://localhost:${port}/uploads/${req.file.filename}`;
        
        // Use a generated ID
        const recId = 'rec-' + Date.now();
        
        await pool.query(
            'INSERT INTO recordings (id, consultation_id, file_url, duration, size_bytes) VALUES ($1, $2, $3, $4, $5)',
            [recId, consultationId, fileUrl, '10 mins', req.file.size] // Hardcoded duration for now, could extract if needed
        );

        // Update consultation status
        await pool.query(
            'UPDATE consultations SET status = $1 WHERE id = $2',
            ['ready', consultationId]
        );
        
        res.json({ success: true, fileUrl, id: recId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
