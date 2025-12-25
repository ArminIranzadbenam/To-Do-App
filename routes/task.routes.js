const router = require("express").Router();
const ctrl = require("../controllers/task.controller");
const validate = require("../middlewares/validate.middleware");
const validator = require("../validators/task.validator");

router.post("/", validate(validator.createTask), ctrl.create);
router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getOne);
router.put("/:id", validate(validator.updateTask), ctrl.update);
router.patch(
  "/:id/status",
  validate(validator.changeStatus),
  ctrl.changeStatus
);
router.delete("/:id", ctrl.remove);

module.exports = router;
