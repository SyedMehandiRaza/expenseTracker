import jwt from "jsonwebtoken";
import User from "../model/user.model.js";
import bcrypt from "bcrypt";

export const renderRegister = (req, res) => {
  return res.render("register.ejs");
};

export const renderLogin = (req, res) => {
  return res.render("login.ejs");
};

export const renderProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.render("profile.ejs", {
        user: null,
        message: "User not found",
      });
    }

    return res.render("profile.ejs", { user, message: null });
  } catch (error) {
    console.error("Error rendering profile:", error.message);
    return res.render("profile.ejs", {
      user: null,
      message: "Something went wrong",
    });
  }
};

export const registerController = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    const imgUrl = req.file ? req.file.path : null;

    if (!name || !email || !password || !confirmPassword)
      return res.render("register.ejs", { message: " All fiels are required" });

    if (password !== confirmPassword)
      return res.render("register.ejs", { message: "password doesn't match" });

    const newUser = new User({
      name,
      email,
      password,
      profilePic: imgUrl,
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("token", token, { httpOnly: true });

    return res.redirect("/home");
  } catch (error) {
    console.log(error.message);
    return res.render("home", { message: "Something Went Wrong" });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.render("/login", { message: "Invalid Credentials" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.render("/login", { message: "Invalid Credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.redirect("/home");
  } catch (error) {
    console.log(error.message);
    res.render("login.ejs", { message: `${error.message}` });
  }
};

export const logoutController = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};

export const updateProfileController = async (req, res) => {
  let user = null;
  try {
    const { name, dob, phone, address } = req.body;

    user = await User.findById(req.user._id);

    if (!user)
      return res.render("profile.ejs", {
        user: null,
        message: "User not found",
      });

    if (name) user.name = name;
    if (dob) user.dob = dob;
    if (address) user.address = address;
    if (phone) user.phone = phone;
    if (req.file) user.profilePic = req.file.path;

    let dobValue = "";
    if (user && user.dob) {
      dobValue = new Date(user.dob).toISOString().split("T")[0];
    }

    await user.save();

    return res.render("profile.ejs", {
      user,
      dobValue,
      message: "Profile Updated Successfully",
    });
  } catch (error) {
    console.error("Update Profile Error:", error.message);
    return res.render("profile.ejs", {
      user,
      message: "Something went wrong",
    });
  }
};

export const changePasswordController = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    const user = await User.findById(req.user._id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch)
      return res.render("profile.ejs", { user, message: "incorrect Password" });

    if (newPassword !== confirmNewPassword)
      return res.render("profile.ejs", { message: "Password do not match" });

    await user.save();

    return res.render("profile.ejs", {
      user,
      message: "password change Successfully",
    });
  } catch (error) {
    return res.render("profile.ejs", {
      user,
      message: "password change Successfully",
    });
  }
};
