const recordController = require("../controllers/record.controller");

module.exports = (server) => {
  // Route
  server.route([
    {
      method: "GET",
      path: "/",
      handler: (request, h) => {
        return "API:t nås via /records";
      },
    },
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
    {
      method: "GET",
      path: "/records/{id}",
      handler: recordController.getRecord,
    },
    {
      method: "DELETE",
      path: "/records/{id}",
      handler: recordController.deleteRecord,
    },
    {
      method: "PUT",
      path: "/records/{id}",
      handler: recordController.editRecord,
    },
  ]);
};
