import app from './app';
import mongoose from 'mongoose';
import config from './app/config/index';
import { Server } from 'http';

let server: Server;

async function main() {
  await mongoose.connect(config.database_url as string);

  server = app.listen(config.port, () => {
    console.log(`Project Management app listening on port ${config.port} 😊`);
  });
}

main();

process.on('unhandledRejection', () => {
  console.log('Unhandled Rejection is detected. Server is Shutting down... 👺');

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on('uncaughtException', () => {
  console.log('Uncaught Exception is detected. Server is Shutting down... 👺');

  process.exit(1);
});

// Promise.reject();
// console.log(x);
