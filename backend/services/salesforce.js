const axios = require("axios");

let accessToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  if (accessToken && Date.now() < tokenExpiry) {
    return accessToken;
  }

  try {
    const params = new URLSearchParams();

    params.append("grant_type", "client_credentials");
    params.append("client_id", process.env.SF_CLIENT_ID);
    params.append("client_secret", process.env.SF_CLIENT_SECRET);

    const response = await axios.post(
      `https://power-connect-1333.my.salesforce.com/services/oauth2/token`,

      params,

      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        timeout: 15000,
      }
    );

    accessToken = response.data.access_token;

    // Token cache (renew after 100 minutes)
    tokenExpiry = Date.now() + 100 * 60 * 1000;

    return accessToken;
  } catch (error) {
    console.error("Salesforce Token Error:", error.response?.data || error.message);

    throw new Error("Unable to generate Salesforce token");
  }
}

async function createLead(data) {
  try {
    const token = await getAccessToken();

    const payload = {
      FirstName: data.fullName?.split(" ")[0] || "",

      LastName: data.fullName?.split(" ").slice(1).join(" ") || data.fullName,

      Phone: data.mobileNumber,

      whatsAppNumber: data.mobileNumber,

      Email: data.emailAddress,

      BudgetRange: data.configuration,

      campaign: data.utm_campaign || "",

      medium: data.utm_medium || "",

      term: data.utm_term || "",

      subSource: data.utm_source || "",

      source: "Website",

      project: "Novo Gardenia",

      channel: "In-House",

      firstEnquirySource: "Website",
    };

    const response = await axios.post(
      `https://power-connect-1333.my.salesforce.com/services/apexrest/LPLeads`,

      payload,

      {
        headers: {
          Authorization: `Bearer ${token}`,

          "Content-Type": "application/json",
        },

        timeout: 20000,
      }
    );

    return response.data;
  } catch (error) {
    console.error("Lead Creation Error:", error.response?.data || error.message);

    throw new Error("Salesforce Lead Creation Failed");
  }
}

module.exports = {
  createLead,
};
