import dotenv from 'dotenv';

import { Kafka, Partitioners } from 'kafkajs';
import  logger  from './../logger/logger.js';

dotenv.config();

const kafkaBrokers = process.env.KAFKA_BROKERS.split(',');
const kafkaClientId = process.env.KAFKA_CLIENT_ID;
const kafkaTopic = process.env.KAFKA_TOPIC;

const kafka = new Kafka({
    clientId: kafkaClientId,
    brokers: kafkaBrokers,
    retry: {
        initialRetryTime: 5,  // initial time to wait before retrying in milliseconds
        retries: 2,            // maximum number of retries before giving up
    },
});


const producer = kafka.producer({ createPartitioner: Partitioners.LegacyPartitioner });

export const initKafka = async () => {
    await producer.connect();
    logger.info('Connected to Kafka broker'); // Log only if connected successfully
    console.log('Connected to Kafka broker')
};


export const runProducer = async (jsonData) => {
    let isConnected = false;
    try {

       
        const messageValue = JSON.stringify(jsonData);
        await producer.send({
            topic: kafkaTopic,
            messages: [{ value: messageValue }],
        });
        
        console.log('Message published successfully', { message: messageValue });
        logger.info('Publishing message...');
        logger.info('Message published successfully', { message: messageValue });

        return { success: true, message: 'Message published successfully', data: messageValue };
    } catch (error) {
        console.log('error publishing to kafka', error)
        logger.error('Error publishing message:', { error: error });
    }
};


export const shutdownKafka = async () => {
    await producer.disconnect();
    logger.info('Disconnected from Kafka broker');
    console.log('Disconnected from Kafka broker')
};

