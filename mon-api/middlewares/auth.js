const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret || secret.trim().length < 16) {
            return res.status(500).json({ message: 'Configuration serveur incomplète.' });
        }

        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Token manquant ou mal formaté' });
        }

        const token = authHeader.split(' ')[1];
        const decodedToken = jwt.verify(token, secret, { algorithms: ['HS256'] });

        req.user = decodedToken;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
};
