"use strict";

const Hapi = require("@hapi/hapi");
const mongoose = require("mongoose");
require("dotenv").config();

const init = async () => {
  const server = Hapi.server({
    port: process.env.PORT || 5000,
    host: "0.0.0.0",
    routes: {
      cors: {
        origin: [
          "http://localhost:5173",
          "https://minvinylsamling.netlify.app",
        ],
        headers: ["Accept", "Content-Type"],
        exposedHeaders: ["WWW-Authenticate", "Server-Authorization"],
        additionalExposedHeaders: ["X-Total-Count"],
        maxAge: 60,
        credentials: true,
      },
    },
  });

  // Connect to MongoDb
  mongoose
    .connect(process.env.DATABASE, {
      dbName: "recordCollection",
    })
    .then(() => {
      console.log("Connected to MongoDb");
    })
    .catch((error) => {
      console.error("Error connecting to database: " + error);
    });

  require("./routes/record.routes")(server);

  await server.start();
  console.log("Server running on %s", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
