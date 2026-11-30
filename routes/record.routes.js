const recordController = require("../controllers/record.controller");

module.exports = (server) => {
  // Route
  server.route([
    {
      method: "GET",
      path: "/records",
      handler: recordController.getAllRecords,
    },
    {
      method: "POST",
      path: "/records",
      handler: recordController.addRecord,
    },
  ]);
};
