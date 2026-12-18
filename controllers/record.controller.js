const Record = require("../models/record.model");

// GET ALL RECORDS
exports.getAllRecords = async (request, h) => {
  try {
    return await Record.find();
  } catch (error) {
    return h.response("Error, couldn't ger records... " + error).code(500);
  }
};

// GET ONE RECORD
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

// ADD A NEW RECORD
exports.addRecord = async (request, h) => {
  try {
    const record = new Record(request.payload);
    return await record.save();
  } catch (error) {
    return h.response("Error, couldn't add record... " + error).code(500);
  }
};

// DELETE A RECORD
exports.deleteRecord = async (request, h) => {
  try {
    const recordId = request.params.id;

    const deleteRecord = await Record.findByIdAndDelete(recordId);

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

// PUT/EDIT A RECORD
exports.editRecord = async (request, h) => {
  try {
    const recordId = request.params.id;
    const newData = request.payload;
    const record = await Record.findByIdAndUpdate(recordId, newData, {
      new: true,
      runValidators: true,
    });

    if (!record) {
      return h
        .response("Error, couldn't find and edit record... " + error)
        .code(404);
    } else {
      return h.response("Record uppdated").code(200);
    }
  } catch (error) {
    return h.response("Error, couldn't get record... " + error).code(500);
  }
};
