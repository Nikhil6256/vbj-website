import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';

// Load env vars
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───

// CORS — allow Vite dev server
app.use(cors({
    // CORS — allow dev servers and production domain
    origin: ['http://localhost:5173', 'http://localhost:4173', 'http://127.0.0.1:5173', 'https://vbjbuildingchemicals.com', 'https://www.vbjbuildingchemicals.com'],
    methods: ['GET', 'POST'],
    credentials: true
}));

// Parse JSON body
app.use(express.json({ limit: '10kb' }));

// Sanitize data against NoSQL injection
app.use(mongoSanitize());

// Rate limiting for API routes
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: {
        success: false,
        message: 'Too many requests. Please try again after 15 minutes.'
    },
    standardHeaders: true,
    legacyHeaders: false
});

// ─── Routes ───
app.use('/api/contact', apiLimiter, contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── Start Server ───
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n🚀 VBJ Backend running on http://localhost:${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health`);
    console.log(`   API endpoint: POST http://localhost:${PORT}/api/contact\n`);
});
