import jwt from 'jsonwebtoken';

// Role-Based Access Control Middleware
const checkRole = (...allowedRoles) => {
    return async (req, res, next) => {
        try {
            const { token } = req.headers;

            if (!token) {
                return res.json({ success: false, message: "Not Authorized. Please login again" });
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Check if user has required role
            if (!allowedRoles.includes(decoded.role)) {
                return res.json({ 
                    success: false, 
                    message: "Access denied. Insufficient permissions." 
                });
            }

            req.userId = decoded.id;
            req.userRole = decoded.role;
            next();

        } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
        }
    }
}

export default checkRole;
