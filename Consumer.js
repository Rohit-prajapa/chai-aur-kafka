const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "my-app",
  brokers: ["10.185.157.27:9092"],
});

async function Init() {
  const consumer = kafka.consumer({
    groupId: "test-group",
  });

  try {
    await consumer.connect();
    console.log("Kafka Consumer connected");

    await consumer.subscribe({
      topic: "test-topic",
      fromBeginning: true,
    });

    console.log("Kafka Consumer subscribed to topic");

    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        console.log({
          topic,
          partition,
          value: message.value.toString(),
        });
      },
    });
  } catch (error) {
    console.error("Kafka Consumer Error:", error);
  }
}

Init();
