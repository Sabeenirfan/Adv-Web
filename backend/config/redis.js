import { createClient } from 'redis';

let redisClient = null;

const connectRedis = async () => {
    try {
        if (process.env.REDIS_ENABLED === 'true') {
            redisClient = createClient({
                url: process.env.REDIS_URL || 'redis://localhost:6379'
            });

            redisClient.on('error', (err) => console.log('Redis Client Error', err));
            redisClient.on('connect', () => console.log('Redis Connected'));

            await redisClient.connect();
        } else {
            console.log('Redis is disabled');
        }
    } catch (error) {
        console.log('Redis connection failed:', error.message);
    }
};

// Get from cache
export const getCache = async (key) => {
    if (!redisClient || !redisClient.isOpen) return null;
    try {
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.log('Cache get error:', error);
        return null;
    }
};

// Set cache
export const setCache = async (key, data, expirationInSeconds = 3600) => {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
        await redisClient.setEx(key, expirationInSeconds, JSON.stringify(data));
        return true;
    } catch (error) {
        console.log('Cache set error:', error);
        return false;
    }
};

// Delete cache
export const deleteCache = async (key) => {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
        await redisClient.del(key);
        return true;
    } catch (error) {
        console.log('Cache delete error:', error);
        return false;
    }
};

// Clear all cache
export const clearAllCache = async () => {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
        await redisClient.flushAll();
        return true;
    } catch (error) {
        console.log('Cache clear error:', error);
        return false;
    }
};

export default connectRedis;
