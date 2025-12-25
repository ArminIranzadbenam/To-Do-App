const Joi = require("joi");

exports.createTask = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().allow(""),
});

exports.updateTask = Joi.object({
  title: Joi.string().min(3),
  description: Joi.string().allow(""),
});

exports.changeStatus = Joi.object({
  status: Joi.string().valid("pending", "done").required(),
});
