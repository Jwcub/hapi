"use strict";

const Hapi = require("@hapi/hapi");
const mongoose = require("mongoose");
require("dotenv").config();

const init = async () => {
  const server = Hapi.server({
    port: 5000,
    host: "localhost",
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

  // Model
  const Record = mongoose.model("Record", {
    artist: String,
    title: String,
    label: String,
    speed: String,
    size: Number,
    discCount: Number,
    releaseYear: Number,
    genres: [String],
  });

  // Route
  server.route([
    {
      method: "GET",
      path: "/records",
      handler: async (request, h) => {
        try {
          return await Record.find();
        } catch (error) {
          return h
            .response("Error, couldn't ger records... " + error)
            .code(500);
        }
      },
    },
    {
      method: "POST",
      path: "/records",
      handler: async (request, h) => {
        try {
          const record = new Record(request.payload);
          return await record.save();
        } catch (error) {
          return h
            .response("Error, couldn't ger records... " + error)
            .code(500);
        }
      },
    },
  ]);

  await server.start();
  console.log("Server running on %s", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
