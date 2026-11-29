const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: "my-app",
  brokers: ["10.185.157.27:9092"],
});

async function Init() {
  const producer = kafka.producer();
  await producer.connect();
  console.log("Kafka Producer connected");

  await producer.send({
    topic: "test-topic",
    messages: [
      { value: "Hello KafkaJS user!" },
    ],
  });
  console.log("Kafka Producer sent message");

  await producer.disconnect();
  console.log("Kafka Producer disconnected");
}

Init();
