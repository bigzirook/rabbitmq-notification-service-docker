const amqp = require("amqplib");

async function start() {
  try {
    const connection = await amqp.connect("amqp://rabbitmq_node");
    const channel = await connection.createChannel();
    console.log("Notification Server is listening to message ");

    await channel.assertQueue("task_created");
    channel.consume("task_created", (msg) => {
      const taskData = JSON.parse(msg.content.toString());
      console.log("Notification New Task : ", taskData);
      channel.ack(msg);
    });
  } catch (err) {
    console.error("RabbitMQ connection error : ", err);
  }
}

start();
