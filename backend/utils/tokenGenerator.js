import jwt from 'jsonwebtoken';

// Generate Access Token (short-lived)
export const generateAccessToken = (id, role = 'user') => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '15m' });
}

// Generate Refresh Token (long-lived)
export const generateRefreshToken = (id, role = 'user') => {
    return jwt.sign({ id, role }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
}

// Generate both tokens
export const generateTokenPair = (id, role = 'user') => {
    return {
        accessToken: generateAccessToken(id, role),
        refreshToken: generateRefreshToken(id, role)
    };
}
