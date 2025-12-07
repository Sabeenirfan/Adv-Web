import { Server } from 'socket.io';

let io;

export const initializeSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
            methods: ["GET", "POST"]
        }
    });

    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        // Join user-specific room
        socket.on('join-user-room', (userId) => {
            socket.join(`user-${userId}`);
            console.log(`User ${userId} joined their room`);
        });

        // Cart update event
        socket.on('cart-update', (data) => {
            const { userId, cartData } = data;
            // Broadcast to all clients in user's room
            io.to(`user-${userId}`).emit('cart-updated', cartData);
        });

        // Product stock update
        socket.on('stock-update', (data) => {
            io.emit('product-stock-updated', data);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized');
    }
    return io;
};

// Emit cart update to specific user
export const emitCartUpdate = (userId, cartData) => {
    if (io) {
        io.to(`user-${userId}`).emit('cart-updated', cartData);
    }
};

// Emit order status update
export const emitOrderUpdate = (userId, orderData) => {
    if (io) {
        io.to(`user-${userId}`).emit('order-updated', orderData);
    }
};

// Emit real-time analytics
export const emitAnalytics = (data) => {
    if (io) {
        io.emit('analytics-update', data);
    }
};
