var mysql = require('mysql');

var connection = mysql.createConnection({
    host:     process.env.MYSQL_HOST     || 'localhost',
    port:     parseInt(process.env.MYSQL_PORT || '3306'),
    user:     process.env.MYSQL_USER     || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'orders',
});

connection.connect(function(err) {
    if (err) {
        console.error(err.stack);
        return;
    }
    console.log('Database connected, thread id:', connection.threadId);
});

module.exports = connection;
