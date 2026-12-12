const prisma = require('../utils/prismaClient');

// GET /notes/sae/:saeId — Récupérer les notes d'une SAE (filtré par étudiant pour ROLE_USER)
exports.getBySae = async (req, res) => {
    try {
        const saeId = parseInt(req.params.saeId, 10);
        if (Number.isNaN(saeId)) {
            return res.status(400).json({ message: 'Identifiant SAE invalide.' });
        }

        // Anti-IDOR : un étudiant ne voit que sa propre note sur la SAE
        const where = { saeId };
        if (req.user.role === 'ROLE_USER') {
            where.etudiantId = req.user.id;
        }

        const notes = await prisma.note.findMany({
            where,
            include: {
                etudiant: { select: { id: true, nom: true, prenom: true, email: true } },
                prof: { select: { id: true, nom: true, prenom: true } }
            },
            orderBy: { etudiant: { nom: 'asc' } }
        });
        res.json(notes);
    } catch (error) {
        console.error('Erreur lecture notes SAE:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// POST /notes — Créer ou mettre à jour une note (upsert)
exports.upsert = async (req, res) => {
    try {
        const { saeId, etudiantId, valeur, commentaire, dateNotation } = req.body;
        const numericValue = parseFloat(valeur);

        if (Number.isNaN(numericValue) || numericValue < 0 || numericValue > 20) {
            return res.status(400).json({ message: 'La note doit être entre 0 et 20.' });
        }

        const note = await prisma.note.upsert({
            where: {
                saeId_etudiantId: { saeId: parseInt(saeId, 10), etudiantId: parseInt(etudiantId, 10) }
            },
            update: {
                valeur: numericValue,
                commentaire: commentaire || null,
                profId: req.user.id,
                dateNotation: dateNotation ? new Date(dateNotation) : new Date()
            },
            create: {
                saeId: parseInt(saeId, 10),
                etudiantId: parseInt(etudiantId, 10),
                profId: req.user.id,
                valeur: numericValue,
                commentaire: commentaire || null,
                dateNotation: dateNotation ? new Date(dateNotation) : new Date()
            },
            include: {
                etudiant: { select: { id: true, nom: true, prenom: true, email: true } },
                prof: { select: { id: true, nom: true, prenom: true } }
            }
        });

        res.json(note);
    } catch (error) {
        console.error('Erreur notation:', error);
        res.status(400).json({ message: 'Erreur lors de la notation' });
    }
};

// DELETE /notes/:id — Supprimer une note
exports.delete = async (req, res) => {
    try {
        const noteId = parseInt(req.params.id, 10);
        if (Number.isNaN(noteId)) {
            return res.status(400).json({ message: 'Identifiant de note invalide.' });
        }
        await prisma.note.delete({ where: { id: noteId } });
        res.json({ message: 'Note supprimée.' });
    } catch (error) {
        console.error('Erreur suppression note:', error);
        res.status(500).json({ message: 'Erreur lors de la suppression' });
    }
};

// GET /notes/etudiant/:etudiantId — Récupérer toutes les notes d'un étudiant
exports.getByStudent = async (req, res) => {
    try {
        const etudiantId = parseInt(req.params.etudiantId, 10);
        if (Number.isNaN(etudiantId)) {
            return res.status(400).json({ message: 'Identifiant étudiant invalide.' });
        }

        // Sécurité : un étudiant ne peut voir que ses propres notes
        if (req.user.role === 'ROLE_USER' && req.user.id !== etudiantId) {
            return res.status(403).json({ message: 'Accès interdit' });
        }

        const notes = await prisma.note.findMany({
            where: { etudiantId },
            include: {
                sae: { select: { id: true, titre: true, semestre: true, anneeUniversitaire: true } },
                prof: { select: { id: true, nom: true, prenom: true } }
            },
            orderBy: { dateNotation: 'desc' }
        });
        res.json(notes);
    } catch (error) {
        console.error('Erreur lecture notes étudiant:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};
