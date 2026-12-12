const prisma = require('../utils/prismaClient');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

function getJwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.trim().length < 16) {
        throw new Error('JWT_SECRET must be configured with at least 16 characters');
    }
    return secret;
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
            return res.status(400).json({ message: 'Email et mot de passe requis' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (!user) {
            return res.status(401).json({ message: 'Identifiants invalides' });
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({ message: 'Identifiants invalides' });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            getJwtSecret(),
            { algorithm: 'HS256', expiresIn: '24h' }
        );

        res.json({
            token,
            user: { id: user.id, email: user.email, nom: user.nom, prenom: user.prenom, role: user.role }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Erreur serveur interne' });
    }
};

exports.register = async (req, res) => {
    try {
        const { email, password, nom, prenom } = req.body;
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            typeof nom !== 'string' ||
            typeof prenom !== 'string' ||
            !email.trim() ||
            !nom.trim() ||
            !prenom.trim()
        ) {
            return res.status(400).json({ message: 'Tous les champs sont requis' });
        }

        if (password.length < 8 || password.length > 128) {
            return res.status(400).json({
                message: 'Le mot de passe doit contenir entre 8 et 128 caractères.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (existingUser) {
            return res.status(400).json({ message: 'Cet email est déjà utilisé' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email: normalizedEmail,
                password: hashedPassword,
                nom: nom.trim(),
                prenom: prenom.trim(),
                role: 'ROLE_USER' // Toujours un étudiant lors d'une inscription publique
            }
        });

        const { password: _, ...userWithoutPassword } = user;
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Erreur lors de l\'inscription' });
    }
};
