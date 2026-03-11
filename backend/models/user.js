const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    password: {
      type: String,
      required: true,
      minLength: 4,
    },

    firstname: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 10,
      unique: true,
    },

    lastname: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 10,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    userType: {
      type: String,
    },

    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
