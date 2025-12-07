import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { createServer } from 'http'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import connectRedis from './config/redis.js';
import { initializeSocket } from './config/socket.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import authRouter from './routes/authRoute.js';
import analyticsRouter from './routes/analyticsRoute.js';

// App Config
const app = express()
const PORT = process.env.PORT || 5000;
const httpServer = createServer(app);

// Initialize connections
connectDB();
connectCloudinary();
connectRedis();

// Initialize WebSocket if enabled
if (process.env.SOCKET_ENABLED === 'true') {
    initializeSocket(httpServer);
    console.log('WebSocket initialized');
}

// middlewares
app.use(express.json())
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true
}))

// api end points
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)
app.use('/api/auth', authRouter)
app.use('/api/analytics', analyticsRouter)

app.get('/', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Lumina Skin API Working',
        version: '2.0.0',
        features: [
            'JWT Auth with Refresh Tokens',
            'Role-Based Access Control',
            'Redis Caching (Optional)',
            'WebSocket Real-Time Updates',
            'Event-Driven Order Processing',
            'Admin Analytics Dashboard'
        ]
    })
})

httpServer.listen(PORT, () => {
    console.log(`✨ Lumina Skin Server started on port: ${PORT}`);
})
