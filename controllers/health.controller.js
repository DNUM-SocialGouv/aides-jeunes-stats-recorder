const mongoose = require("mongoose")
const benefitsRecordsModel = require.main.require(
  "./models/benefitsRecords.model.js",
)

const MONGOOSE_CONNECTED = 1

async function getHealth(request, response) {
  if (mongoose.connection.readyState !== MONGOOSE_CONNECTED) {
    return response.status(503).json({ status: "error", mongo: "disconnected" })
  }

  try {
    const lastRecordAt = await benefitsRecordsModel.getLastRecordDate()
    response.status(200).json({ status: "ok", last_record_at: lastRecordAt })
  } catch (error) {
    console.error(error.message)
    response.status(503).json({ status: "error", mongo: "query_failed" })
  }
}

module.exports = { getHealth }
