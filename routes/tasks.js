const router = require("express").Router();
const tasksCtrl = require("../controllers/tasks");

router.get("/", tasksCtrl.tasks_index_get);
router.get("/new", tasksCtrl.tasks_new_get);

router.post("/", tasksCtrl.tasks_create_post);
router.get("/:id", tasksCtrl.tasks_show_get);

router.get("/:id/edit", tasksCtrl.tasks_edit_get);
router.put("/:id", tasksCtrl.tasks_update_put);

router.delete("/:id", tasksCtrl.tasks_delete_delete);

module.exports = router;
