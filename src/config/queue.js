const amqp = require('amqplib');

module.exports = async () => {
    const connection = await amqp.connect(
        process.env.RABBITMQ_URL || 'amqp://localhost'
    );
    const channel = await connection.createChannel();
    await channel.assertQueue('events', { durable: true });
    return channel;
};
