import express from 'express';
import { generateTokenPair } from '../utils/tokenGenerator.js';
import verifyRefreshToken from '../middleware/refreshTokenAuth.js';
import userModel from '../models/userModel.js';

const authRouter = express.Router();

// Refresh Token Route
authRouter.post('/refresh', verifyRefreshToken, async (req, res) => {
    try {
        const userId = req.userId;
        const userRole = req.userRole;

        // Generate new token pair
        const tokens = generateTokenPair(userId, userRole);

        // Update refresh token in database
        await userModel.findByIdAndUpdate(userId, { 
            refreshToken: tokens.refreshToken 
        });

        res.json({
            success: true,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Logout Route - Invalidate refresh token
authRouter.post('/logout', async (req, res) => {
    try {
        const { userId } = req.body;

        if (userId) {
            await userModel.findByIdAndUpdate(userId, { refreshToken: null });
        }

        res.json({ success: true, message: "Logged out successfully" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default authRouter;
