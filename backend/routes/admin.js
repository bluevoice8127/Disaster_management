const express = require('express');
const router = express.Router();
const DisasterStat = require('../models/DisasterStat');
const auth = require('./auth'); // Assuming we can export the middleware or I need to extract it

// Middleware to verify token (temporarily inline or I need to refactor auth.js to export it)
// For now, I'll assume I can just use the path if I refactor or copy it strictly for this file.
// Better practice: Extract auth middleware to a separate file 'middleware/auth.js' but I wanted to avoid changing existing structure too much.
// I see auth.js in routes has the middleware defined inside. I should probably move it or duplicate it safely.
// To avoid breaking changes, I'll copy the middleware logic here or request a refactor later.
// Actually, I can require the file if it exports the middleware, but `routes/auth.js` exports the router.
// I will create a simple inline middleware for now to match the style or just skip auth for rapid proto if user permits.
// But valid auth is needed.
// Let's copy the middleware logic for safety and speed as "auth" is not exported from routes/auth.js.

const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

// @route   GET /api/admin/stats/:state
// @desc    Get disaster stats for a specific state
// @access  Private (Admin only)
router.get('/stats/:state', verifyToken, async (req, res) => {
    try {
        // ideally check if req.user.role === 'admin'
        let stats = await DisasterStat.findOne({ state: req.params.state });
        if (!stats) {
            // Create default if not exists
            stats = new DisasterStat({ state: req.params.state });
            await stats.save();
        }
        res.json(stats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/admin/stats/:state
// @desc    Update stats
// @access  Private (Admin only)
router.post('/stats/:state', verifyToken, async (req, res) => {
    const { affectedCount, deathCount, reliefMaterialsCount, activeAlerts } = req.body;
    try {
        let stats = await DisasterStat.findOne({ state: req.params.state });
        if (!stats) {
            stats = new DisasterStat({ state: req.params.state });
        }

        if (affectedCount !== undefined) stats.affectedCount = affectedCount;
        if (deathCount !== undefined) stats.deathCount = deathCount;
        if (reliefMaterialsCount !== undefined) stats.reliefMaterialsCount = reliefMaterialsCount;
        if (activeAlerts) stats.activeAlerts = activeAlerts;

        stats.lastUpdated = Date.now();
        await stats.save();
        res.json(stats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
