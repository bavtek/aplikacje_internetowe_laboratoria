const router = require("express").Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const userRepository = require("../repositories/mysql/userRepository");
const { jwtSecret, jwtExpiresIn } = require("../config/env");
const ApiError = require("../errors/ApiError");
const { toUser } = require("../mappers/userMapper");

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

const loginRules = [
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Niepoprawny adres e-mail"),
  body("password")
    .isString()
    .notEmpty()
    .withMessage("Hasło jest wymagane")
];

const DUMMY_HASH =
  "$2b$12$kGe9PzplSAqE3aNGtpcnGeHrsQ9QaNvBwlpsE1PMCah7PfiLO6512";

function createAccessToken(user) {
  return jwt.sign(
    { sub: String(user.id), role: user.role },
    jwtSecret,
    { algorithm: "HS256", expiresIn: jwtExpiresIn }
  );
}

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

router.post("/login", loginRules, validate, async (req, res) => {
  const { email, password } = req.body;
  const user = await userRepository.findByEmail(email);

  const passwordOk = await bcrypt.compare(
    password,
    user?.password_hash ?? DUMMY_HASH
  );
  const valid = user !== null && passwordOk;

  if (!valid) {
    throw new ApiError(
      401,
      "Unauthorized",
      "Nieprawidłowy e-mail lub hasło."
    );
  }

  res.json({
    accessToken: createAccessToken(user),
    user: toUser(user)
  });
});

module.exports = router;
