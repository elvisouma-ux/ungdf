const bcrypt = require("bcryptjs");
const User = require("../models/user");
const jwt = require("jsonwebtoken");

exports.processRegister = async (req, res) => {
  const { email, firstname, lastname, password, phone } = req.body;

  const JWT_SECRET = "B3wFe6WyRrFDQ3r0vDircfvH3k7AIwg4DVC8VhTfI";

  try {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const existingFirstname = await User.findOne({ firstname });
    if (existingFirstname) {
      return res.status(400).json({ error: "Firstname taken!" });
    }

    const existingLastname = await User.findOne({ lastname });
    if (existingLastname) {
      return res.status(400).json({ error: "Lastname taken!" });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ error: "Email taken!" });
    }

    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      return res.status(400).json({ error: "Phone taken!" });
    }

    const newUser = await User.create({
      email,
      firstname,
      lastname,
      phone,
      password: hash,
    });

    await newUser.save();

    const userID = { id: newUser.id };
    const tokenID = jwt.sign(userID, JWT_SECRET, {
      expiresIn: "24h",
    });

    return res.status(200).json({
      isAdmin: false,
      result: newUser,
      tokenID: tokenID,
      message: "User created successfully.",
    });
  } catch (error) {
    console.log(error.message);
  }
};

exports.processLogin = async (req, res) => {
  const { email, password } = req.body;

  const JWT_SECRET = "B3wFe6WyRrFDQ3r0vDircfvH3k7AIwg4DVC8VhTfI";

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User is not registered.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(404).json({ message: "Password does not match." });
    }

    const userID = { id: user.id };
    const tokenID = jwt.sign(userID, JWT_SECRET, {
      expiresIn: "24h",
    });

    return res
      .status(200)
      .json({ isAdmin: false, result: user, tokenID: tokenID });
  } catch (error) {
    console.log(error.message);
  }
};
