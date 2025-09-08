import { runProducer } from "./../kafka/producer.js";

// export const sendOtpToKafka = async (event, data) => {
//   await runProducer({
//     event: event,
//     data: data,
//   });
// };


export const sendAuditToKafka = async (event, data) => {
  await runProducer({
    event: event,
    data: data,
  });
};

// export const sendPasswordSetEmailToKafka = async (event, data) => {
//   await runProducer({
//     event: event,
//     data: data,
//   });
// }