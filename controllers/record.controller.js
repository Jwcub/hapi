const Record = require("../models/record.model");

exports.getAllRecords = async (request, h) => {
  try {
    return await Record.find();
  } catch (error) {
    return h.response("Error, couldn't ger records... " + error).code(500);
  }
};

exports.getRecord = async (request, h) => {
  try {
    const rekord = await Record.findById(request.params.id);
    if (!rekord) {
      return h.status(404).json({ message: "Skivan hittades inte" });
    } else {
      return rekord;
    }
  } catch (error) {
    return h.response("Error, couldn't get record... " + error).code(500);
  }
};

exports.addRecord = async (request, h) => {
  try {
    const record = new Record(request.payload);
    return await record.save();
  } catch (error) {
    return h.response("Error, couldn't add record... " + error).code(500);
  }
};

exports.deleteRecord = async (request, h) => {
  try {
    const recordId = request.params.id;

    const deleteRecord = await Record.findOneAndDelete({ _id: recordId });

    if (!deleteRecord) {
      return h
        .response("Error, couldn't find and delete record... " + error)
        .code(404);
    }
    return h.response("Record deleted").code(200);
  } catch (error) {
    return h.response("Error, couldn't delete record... " + error).code(500);
  }
};
