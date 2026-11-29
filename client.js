const { Kafka } = require('kafkajs');
exports.kafka = new Kafka({
  clientId: "my-app",
  brokers: ["10.185.157.27:9092"],
});
