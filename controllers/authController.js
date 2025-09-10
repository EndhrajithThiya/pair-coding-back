import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Team from "../models/Team.js";

// Register
export const registerUser = async (req, res) => {
  try {
    const { username, password, teamName } = req.body;

    // check existing user
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // check/create team
    let team = await Team.findOne({ teamName });
    if (!team) {
      team = new Team({ teamName, members: [] });
      await team.save();
    }

    // limit team members to 2
    if (team.members.length >= 2) {
      return res.status(400).json({ message: "Team already full (2 members)" });
    }

    // create user
    const user = new User({ username, password: hashedPassword, team: team._id });
    await user.save();

    // add user to team
    team.members.push(user._id);
    await team.save();

    return res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Login
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // check user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // generate JWT
    const token = jwt.sign({ id: user._id, team: user.team }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, username: user.username, team: user.team },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
