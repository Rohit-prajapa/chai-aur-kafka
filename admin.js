
const { kafka } = require('./client.js');


async function Init() {
  const admin = kafka.admin();
  admin.connect();
  console.log("Kafka Admin connected");

await admin.createTopics({
  topics: [
    {
      topic: "test-topic",
      numPartitions: 2,
    },
  ],
});
  console.log("Kafka Admin created topics");

  await admin.disconnect();
  console.log("Kafka Admin disconnected");
}


Init();
