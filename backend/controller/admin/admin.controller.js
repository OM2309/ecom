const { signup } = require("../../service/admin/admin.service");

module.exports = {
  signup: async (req, res) => {
    try {
      await signup(req, res);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message || "Something went wrong",
      });
    }
  },
};
