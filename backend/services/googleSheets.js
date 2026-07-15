const axios = require("axios");

async function insertLead(data) {
  try {
    console.log("Sending to Google Script...");
    console.log(process.env.GOOGLE_SCRIPT_URL);
    console.log(data);

    const response = await axios.post(process.env.GOOGLE_SCRIPT_URL, data, {
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 15000,
    });

    console.log("Google Response:");
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.log("======================");
    console.log("Google Script Error");
    console.log(error.response?.status);
    console.log(error.response?.data);
    console.log(error.message);
    console.log("======================");

    throw error;
  }
}

module.exports = {
  insertLead,
};
