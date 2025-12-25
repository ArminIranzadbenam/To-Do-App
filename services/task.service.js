const Task = require("../models/task.model");

exports.createTask = (data) => Task.create(data);

exports.getTasks = () => Task.find();

exports.getTaskById = async (id) => {
  const task = await Task.findById(id);
  if (!task) throw { status: 404, message: "Task not found" };
  return task;
};

exports.updateTask = async (id, data) => {
  const task = await Task.findByIdAndUpdate(id, data, { new: true });
  if (!task) throw { status: 404, message: "Task not found" };
  return task;
};

exports.changeStatus = async (id, status) => {
  const task = await Task.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );
  if (!task) throw { status: 404, message: "Task not found" };
  return task;
};

exports.deleteTask = async (id) => {
  const task = await Task.findByIdAndDelete(id);
  if (!task) throw { status: 404, message: "Task not found" };
};
