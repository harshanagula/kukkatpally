const salesforceService = require("../services/salesforce.js");
const googleSheetService = require("../services/googleSheets.js");

exports.createLead = async (req, res) => {
  try {
    const data = req.body;

    const sfResponse = await salesforceService.createLead(data);

    data.salesforceLeadId = sfResponse.leadId || "";

    await googleSheetService.insertLead(data);

    return res.status(201).json({
      success: true,

      salesforce: sfResponse,

      message: "Lead Created Successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};
