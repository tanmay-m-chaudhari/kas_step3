const Minio = require('minio');

module.exports = () => {
    const client = new Minio.Client({
        endPoint: process.env.MINIO_ENDPOINT || 'localhost',
        port: parseInt(process.env.MINIO_PORT || '9000'),
        useSSL: false,
        accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
        secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin',
    });

    const BUCKET = 'uploads';
    client.bucketExists(BUCKET, (err, exists) => {
        if (!exists) client.makeBucket(BUCKET, 'us-east-1', () => {});
    });

    return client;
};
