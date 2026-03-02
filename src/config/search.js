const { Client } = require('@elastic/elasticsearch');

module.exports = () => {
    const client = new Client({
        node: process.env.ELASTICSEARCH_URL || 'http://localhost:9200',
    });

    client.indices.create({ index: 'events' }, { ignore: [400] })
        .catch(console.error);

    return client;
};
