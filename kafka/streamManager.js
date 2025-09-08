const shouldSendData = async (data, type) => {
    if (!data) return false;
    const message = JSON.parse(type == 'email' ? data.message : data.data);
    const userId = message.user_id;
    const topic = message.topic;
    return await notificationService.shouldSendNotification(userId, topic, type);
};

const event_functions = Object.freeze({
    // capture fraud alert
    [KafkaKeys.FRAUD_ALERT]: async (data) => {
        console.log('capturing fraud alert: ', resp);
        FraudLogService.saveFraudLog(data);
        // 
    },
});

export const streamProcessor = async ({ data }) => {
    // Log the Kafka data.
    // console.log('Kafka Data: ', data, JSON.stringify(data));

    // Validate Kafka data structure.
    if (!data.event) {
        console.error('No event provided in Kafka data.');
        return;
    }
    if (!event_functions[data.event]) {
        console.error(`No function defined for event: ${data.event}`);
        return;
    }

    try {
        //await event_functions[data.event](data);
        if (event_functions[data.event]) {
            await event_functions[data.event](data);
        }
    } catch (error) {
        console.error(`Error processing event: ${data.event}`, error);
    }

    // Log the event processing completion.
    console.log(`Finished processing event: ${data.event}`);

};
