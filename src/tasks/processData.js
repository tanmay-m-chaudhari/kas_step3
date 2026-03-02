module.exports = async (pool) => {
    try {
        const res = await pool.query('SELECT NOW() as current_time, COUNT(*) as task_count FROM tasks');
        return res.rows[0];
    } catch (err) {
        console.error(err.message);
        throw err;
    }
};
