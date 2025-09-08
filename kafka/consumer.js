import dotenv from 'dotenv';
import { Kafka } from 'kafkajs';

dotenv.config();

async function createConsumer(onData, group, client) {
  const kafka = new Kafka({
    clientId: client,
    brokers: [process.env.KAFKA_HOST || process.env.KAFKA_BROKERS],
  });

  const consumer = kafka.consumer({
    groupId: group,
    fromBeginning: 'earliest',
  });

  await consumer.connect();

  await consumer.subscribe({
    topic: process.env.KAFKA_TOPIC,
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const key = message.key;
      const value = JSON.parse(message.value.toString());


      const json = {
        timestamp: message.timestamp,
        key: key,
        data: value,
        partition: partition,
        offset: message.offset,
        size: message.size,
      };
      onData(json);
    },
  });

  return consumer;
}

export const startConsumer = async (onData, { group, client }) => {
  const consumer = await createConsumer(onData, group, client);

  process.on('SIGINT', async () => {
    // console.log('\nDisconnecting consumer ...');
    await consumer.disconnect();
    process.exit(0);
  });
}

