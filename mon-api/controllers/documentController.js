const prisma = require('../utils/prismaClient');

function isSafeExternalUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return false;
    try {
        const parsed = new URL(rawUrl.trim());
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

function buildUploadedFileUrl(req, filename) {
    if (process.env.API_PUBLIC_URL) {
        return `${process.env.API_PUBLIC_URL.replace(/\/$/, '')}/uploads/${filename}`;
    }
    return `${req.protocol}://${req.get('host')}/uploads/${filename}`;
}

exports.getAll = async (req, res) => {
    try {
        const isStaff = req.user.role === 'ROLE_ADMIN' || req.user.role === 'ROLE_PROF';
        // Anti-IDOR : un étudiant voit les consignes/ressources et uniquement ses propres rendus
        const where = isStaff
            ? {}
            : {
                OR: [
                    { type: { in: ['consigne', 'ressource'] } },
                    { userId: req.user.id }
                ]
            };

        const documents = await prisma.document.findMany({
            where,
            include: {
                sae: { select: { titre: true } },
                user: { select: { nom: true, prenom: true } }
            }
        });
        res.json(documents);
    } catch (error) {
        console.error('Erreur lecture documents:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

exports.getOne = async (req, res) => {
    try {
        const docId = parseInt(req.params.id, 10);
        if (Number.isNaN(docId)) {
            return res.status(400).json({ message: 'Identifiant document invalide.' });
        }

        const document = await prisma.document.findUnique({ where: { id: docId } });
        if (!document) return res.status(404).json({ message: 'Document non trouvé' });

        const isStaff = req.user.role === 'ROLE_ADMIN' || req.user.role === 'ROLE_PROF';
        if (!isStaff && document.type === 'rendu' && document.userId !== req.user.id) {
            return res.status(403).json({ message: 'Accès interdit à ce rendu.' });
        }

        res.json(document);
    } catch (error) {
        console.error('Erreur lecture document:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

exports.create = async (req, res) => {
    try {
        const { nom, type, saeId } = req.body;
        if (!['consigne', 'ressource', 'rendu'].includes(type)) {
            return res.status(400).json({ message: 'Type de document invalide' });
        }
        if (req.user.role === 'ROLE_USER' && type !== 'rendu') {
            return res.status(403).json({ message: 'Seuls les enseignants et administrateurs peuvent ajouter des consignes ou ressources.' });
        }

        let cheminFichier;
        if (req.file) {
            cheminFichier = buildUploadedFileUrl(req, req.file.filename);
        } else if (req.body.cheminFichier) {
            if (!isSafeExternalUrl(req.body.cheminFichier)) {
                return res.status(400).json({ message: 'Lien invalide : seuls les protocoles http:// et https:// sont autorisés.' });
            }
            cheminFichier = req.body.cheminFichier.trim();
        }

        if (!cheminFichier) {
            return res.status(400).json({ message: 'Un fichier ou un lien est requis' });
        }

        const document = await prisma.document.create({
            data: { nom, cheminFichier, type, saeId: parseInt(saeId, 10), userId: req.user.id }
        });
        res.status(201).json(document);
    } catch (error) {
        console.error('Erreur création document:', error);
        res.status(400).json({ message: 'Erreur de création' });
    }
};

exports.update = async (req, res) => {
    try {
        const { nom, cheminFichier, type, saeId } = req.body;
        if (type && !['consigne', 'ressource', 'rendu'].includes(type)) {
            return res.status(400).json({ message: 'Type de document invalide' });
        }

        const data = {};
        if (type) data.type = type;
        if (nom) data.nom = nom;

        if (req.file) {
            data.cheminFichier = buildUploadedFileUrl(req, req.file.filename);
        } else if (cheminFichier) {
            if (!isSafeExternalUrl(cheminFichier)) {
                return res.status(400).json({ message: 'Lien invalide : seuls les protocoles http:// et https:// sont autorisés.' });
            }
            data.cheminFichier = cheminFichier.trim();
        }

        if (saeId) data.saeId = parseInt(saeId, 10);

        const document = await prisma.document.update({
            where: { id: parseInt(req.params.id, 10) },
            data
        });
        res.json(document);
    } catch (error) {
        console.error('Erreur mise à jour document:', error);
        res.status(400).json({ message: 'Erreur de mise à jour' });
    }
};

exports.delete = async (req, res) => {
    try {
        const docId = parseInt(req.params.id, 10);
        if (Number.isNaN(docId)) {
            return res.status(400).json({ message: 'Identifiant document invalide.' });
        }

        const document = await prisma.document.findUnique({ where: { id: docId } });
        if (!document) {
            return res.status(404).json({ message: 'Document non trouvé' });
        }

        const isOwner = document.userId === req.user.id;
        const isStaff = req.user.role === 'ROLE_ADMIN' || req.user.role === 'ROLE_PROF';

        if (!isOwner && !isStaff) {
            return res.status(403).json({ message: 'Vous n\'êtes pas autorisé à supprimer ce document.' });
        }

        await prisma.document.delete({ where: { id: docId } });
        res.json({ message: 'Document supprimé' });
    } catch (error) {
        console.error('Erreur suppression document:', error);
        res.status(500).json({ message: 'Erreur de suppression' });
    }
};
