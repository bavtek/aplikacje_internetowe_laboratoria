const router = require("express").Router();
const { body, param } = require("express-validator");
const controller = require("../controllers/studentController");
const validate = require("../middleware/validate");

const idRule = param("id")
  .isInt({ min: 1 })
  .withMessage("Identyfikator musi być dodatnią liczbą całkowitą")
  .toInt();

const studentRules = [
  body("fullName")
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("Imię i nazwisko: od 3 do 120 znaków"),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Niepoprawny adres e-mail"),
  body("city")
    .trim()
    .notEmpty()
    .withMessage("Miasto jest wymagane"),
  body("fieldOfStudy")
    .trim()
    .notEmpty()
    .withMessage("Kierunek jest wymagany"),
  body("year")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rok musi należeć do zakresu 1-5")
    .toInt(),
  body("active")
    .optional()
    .isBoolean({ strict: true })
    .withMessage("Pole active musi być wartością logiczną (true/false)")
];

const studentPatchRules = [
  body("fullName")
    .optional()
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("Imię i nazwisko: od 3 do 120 znaków"),
  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Niepoprawny adres e-mail"),
  body("city")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Miasto nie może być puste"),
  body("fieldOfStudy")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Kierunek nie może być pusty"),
  body("year")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rok musi należeć do zakresu 1-5")
    .toInt(),
  body("active")
    .optional()
    .isBoolean({ strict: true })
    .withMessage("Pole active musi być wartością logiczną (true/false)")
];

router.get("/", controller.getAll);
router.get("/:id", idRule, validate, controller.getById);
router.get("/:id/courses", idRule, validate, controller.getCourses);
router.post("/", studentRules, validate, controller.create);
router.put("/:id", idRule, studentRules, validate, controller.update);
router.patch("/:id", idRule, studentPatchRules, validate, controller.patch);
router.delete("/:id", idRule, validate, controller.remove);

module.exports = router;
