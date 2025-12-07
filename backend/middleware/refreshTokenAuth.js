import jwt from 'jsonwebtoken';

// Middleware to verify refresh token
const verifyRefreshToken = async (req, res, next) => {
    try {
        const refreshToken = req.body.refreshToken || req.cookies.refreshToken;

        if (!refreshToken) {
            return res.json({ success: false, message: "Refresh token required" });
        }

        // Verify refresh token
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Invalid refresh token" });
    }
}

export default verifyRefreshToken;
