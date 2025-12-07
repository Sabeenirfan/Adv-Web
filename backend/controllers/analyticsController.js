import analyticsModel from '../models/analyticsModel.js';
import orderModel from '../models/orderModel.js';
import userModel from '../models/userModel.js';
import productModel from '../models/productModel.js';
import { emitAnalytics } from '../config/socket.js';

// Get dashboard analytics
const getDashboardAnalytics = async (req, res) => {
    try {
        const { period = '7d' } = req.query; // 7d, 30d, 1y
        
        // Calculate date range
        const endDate = new Date();
        const startDate = new Date();
        if (period === '7d') startDate.setDate(startDate.getDate() - 7);
        else if (period === '30d') startDate.setDate(startDate.getDate() - 30);
        else if (period === '1y') startDate.setFullYear(startDate.getFullYear() - 1);

        // Get total orders
        const totalOrders = await orderModel.countDocuments({
            date: { $gte: startDate, $lte: endDate }
        });

        // Get total revenue
        const revenueData = await orderModel.aggregate([
            { $match: { date: { $gte: startDate, $lte: endDate }, status: { $ne: 'Cancelled' } } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);
        const totalRevenue = revenueData[0]?.total || 0;

        // Get total users
        const totalUsers = await userModel.countDocuments({
            createdAt: { $gte: startDate, $lte: endDate }
        });

        // Get top selling products
        const topProducts = await orderModel.aggregate([
            { $match: { date: { $gte: startDate, $lte: endDate } } },
            { $unwind: '$items' },
            { $group: { 
                _id: '$items.productId', 
                totalSold: { $sum: '$items.quantity' },
                revenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
            }},
            { $sort: { totalSold: -1 } },
            { $limit: 5 }
        ]);

        // Get sales trend
        const salesTrend = await orderModel.aggregate([
            { $match: { date: { $gte: startDate, $lte: endDate } } },
            { $group: {
                _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
                count: { $sum: 1 },
                revenue: { $sum: '$amount' }
            }},
            { $sort: { _id: 1 } }
        ]);

        const analytics = {
            totalOrders,
            totalRevenue,
            totalUsers,
            topProducts,
            salesTrend,
            period
        };

        // Emit real-time update
        emitAnalytics(analytics);

        res.json({ success: true, data: analytics });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Get real-time metrics
const getRealtimeMetrics = async (req, res) => {
    try {
        const now = new Date();
        const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

        // Active users (logged in last 24h)
        const activeUsers = await userModel.countDocuments({
            lastLogin: { $gte: last24h }
        });

        // Orders today
        const ordersToday = await orderModel.countDocuments({
            date: { $gte: new Date(now.setHours(0, 0, 0, 0)) }
        });

        // Revenue today
        const revenueToday = await orderModel.aggregate([
            { $match: { date: { $gte: new Date(now.setHours(0, 0, 0, 0)) } } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        // Low stock products
        const lowStock = await productModel.countDocuments({
            stock: { $lt: 10 }
        });

        const metrics = {
            activeUsers,
            ordersToday,
            revenueToday: revenueToday[0]?.total || 0,
            lowStock,
            timestamp: new Date()
        };

        res.json({ success: true, data: metrics });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Store analytics data
const recordAnalytics = async (metric, value, metadata = {}) => {
    try {
        await analyticsModel.create({
            date: new Date(),
            metric,
            value,
            metadata
        });
    } catch (error) {
        console.log('Analytics recording error:', error);
    }
};

export { getDashboardAnalytics, getRealtimeMetrics, recordAnalytics };
