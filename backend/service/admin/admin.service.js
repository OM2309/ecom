const Admin = require("../../models/admin.model"); // apna model ka path dalna
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = {
  signup: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;

      const existingAdmin = await Admin.findOne({ email });

      if (existingAdmin) {
        return res.status(400).json({ message: "Admin already exists" });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // create new admin
      const newAdmin = new Admin({
        name,
        email,
        password: hashedPassword,
        role,
      });

      await newAdmin.save();

      // create JWT token
      const token = jwt.sign(
        { id: newAdmin._id, role: newAdmin.role },
        "3we4rt3",
        { expiresIn: "1h" }
      );

      res.status(201).json({
        message: "Admin registered successfully",
        admin: {
          id: newAdmin._id,
          name: newAdmin.name,
          email: newAdmin.email,
          role: newAdmin.role,
        },
        token,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server Error" });
    }
  },
};
