const Joi = require("joi");

const schema = Joi.object({
  fullName: Joi.string().required(),
  mobileNumber: Joi.string().required(),
  emailAddress: Joi.string().email().required(),
  configuration: Joi.string().allow("", null),

  utm_source: Joi.string().allow("", ""),
  utm_medium: Joi.string().allow("", ""),
  utm_campaign: Joi.string().allow("", ""),
  utm_term: Joi.string().allow("", ""),
  utm_content: Joi.string().allow("", ""),

  gclid: Joi.string().allow("", ""),
  fbclid: Joi.string().allow("", ""),

  landing_page_url: Joi.string().allow("", ""),
  browser: Joi.string().allow("", ""),
  device: Joi.string().allow("", ""),
  timestamp: Joi.string().allow("", ""),
  campaign: Joi.string().allow("", ""),
  source: Joi.string().allow("", ""),
  intent: Joi.string().allow("", ""),
  lead_type: Joi.string().allow("", ""),
});

module.exports = (req, res, next) => {
  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,

      message: error.details[0].message,
    });
  }

  next();
};
