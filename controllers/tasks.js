const Task = require("../models/task");

exports.tasks_index_get = async (req, res) => {
  const tasks = await Task.find({ user: req.session.user._id });
  res.render("tasks/index.ejs", { tasks });
};

exports.tasks_new_get = async (req, res) => {
  res.render("tasks/new.ejs");
};

exports.tasks_create_post = async (req, res) => {
  req.body.user = req.session.user._id;
  await Task.create(req.body);
  res.redirect("/tasks");
};

exports.tasks_show_get = async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.render("tasks/show.ejs", { task });
};

exports.tasks_edit_get = async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.render("tasks/edit.ejs", { task });
};

exports.tasks_update_put = async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/tasks/${req.params.id}`);
};

exports.tasks_delete_delete = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect("/tasks");
};
