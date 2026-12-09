const router = require("express").Router();
const bcrypt = require("bcrypt");
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const userRepository = require("../repositories/mysql/userRepository");

const registerRules = [
  body("firstName")
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("Imię: od 2 do 80 znaków"),
  body("lastName")
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage("Nazwisko: od 2 do 80 znaków"),
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Niepoprawny adres e-mail"),
  body("password")
    .isString()
    .withMessage("Hasło musi być tekstem")
    .isLength({ min: 10 })
    .withMessage("Hasło: co najmniej 10 znaków")
    .isByteLength({ max: 72 })
    .withMessage("Hasło: najwyżej 72 bajty")
];

router.post("/register", registerRules, validate, async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, 12);

  const id = await userRepository.create({
    firstName,
    lastName,
    email,
    passwordHash
  });

  res.status(201).json({
    id,
    firstName,
    lastName,
    email,
    role: "user"
  });
});

module.exports = router;
