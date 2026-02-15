const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const ses = new SESClient({ region: process.env.AWS_REGION || 'ap-northeast-1' });

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'b1017041@gmail.com';

async function sendTodoNotification(todo) {
  const params = {
    Source: NOTIFY_EMAIL,
    Destination: {
      ToAddresses: [NOTIFY_EMAIL],
    },
    Message: {
      Subject: {
        Data: `[TODO追加] ${todo.title}`,
        Charset: 'UTF-8',
      },
      Body: {
        Text: {
          Data: `新しいTODOが追加されました。\n\nタイトル: ${todo.title}\n作成日時: ${todo.created_at}\n`,
          Charset: 'UTF-8',
        },
      },
    },
  };

  try {
    await ses.send(new SendEmailCommand(params));
    console.log(`Notification sent for todo: ${todo.title}`);
  } catch (err) {
    console.error('Failed to send notification:', err.message);
  }
}

module.exports = { sendTodoNotification };
