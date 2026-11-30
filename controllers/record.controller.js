const Record = require("../models/record.model");

exports.getAllRecords = async (request, h) => {
  try {
    return await Record.find();
  } catch (error) {
    return h.response("Error, couldn't ger records... " + error).code(500);
  }
};

exports.addRecord = async (request, h) => {
  try {
    const record = new Record(request.payload);
    return await record.save();
  } catch (error) {
    return h.response("Error, couldn't ger records... " + error).code(500);
  }
};
