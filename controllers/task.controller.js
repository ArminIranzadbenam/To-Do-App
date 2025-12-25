const service = require("../services/task.service");

exports.create = async (req, res, next) => {
  try {
    const task = await service.createTask(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (e) {
    next(e);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const tasks = await service.getTasks();
    res.json({ success: true, data: tasks });
  } catch (e) {
    next(e);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const task = await service.getTaskById(req.params.id);
    res.json({ success: true, data: task });
  } catch (e) {
    next(e);
  }
};

exports.update = async (req, res, next) => {
  try {
    const task = await service.updateTask(req.params.id, req.body);
    res.json({ success: true, data: task });
  } catch (e) {
    next(e);
  }
};

exports.changeStatus = async (req, res, next) => {
  try {
    const task = await service.changeStatus(req.params.id, req.body.status);
    res.json({ success: true, data: task });
  } catch (e) {
    next(e);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await service.deleteTask(req.params.id);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
};
