var db = require('../db/connection');

module.exports = function dataRoute(req, res) {
    db.query('SELECT 1 AS alive, NOW() AS server_time', function(err, results) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ data: results[0] });
    });
};
