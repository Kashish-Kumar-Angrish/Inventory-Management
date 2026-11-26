import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    const [scheme, token] = req.headers.authorization?.split(' ') || [];
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (typeof payload !== 'object' || !payload.id) {
            return res.status(401).json({ success: false, message: 'Invalid or expired token' });
        }

        req.userId = payload.id;
        next();
    } catch {
        return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
};

export default authMiddleware;
