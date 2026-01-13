import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usersRouter from './api/users/users.route';
import helmet from 'helmet';

dotenv.config();

const app = express();

// Security
app.use(helmet());

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL! }));

// Body Parser
app.use(express.json());

// Routes
app.use('/api/users', usersRouter);

// Health Check
app.get('/health', (_, res) => res.json({ status: 'ok' }));

// Start Server
app.listen(process.env.PORT!, () => console.log('🚀 Server running'));