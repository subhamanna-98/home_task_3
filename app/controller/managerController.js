

const User = require("../models/user");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class ManagerController {

    async ManagerRegister(req, res) {
        try {
            const { name, email, phone, password } = req.body;

            if (!name || !email || !phone || !password) {
                return res.status(400).json({
                    success: false,
                    message: "All field are required",
                });
            }

            const existManager = await User.findOne({ email });

            if (existManager) {
                return res.status(400).json({
                    message: "Manager already exist",
                });
            }

            const salt = await bcrypt.genSalt(10);

            const hashPassword = await bcrypt.hash(password, salt);

            const userdata = new User({
                name,
                email,
                phone,
                password: hashPassword,
                role : "manager"
            });

            const result = await userdata.save();

            if (result) {
                return res.status(201).json({
                    success: true,
                    message: "Manager created successfully",
                    data: result,
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }

    async ManagerLogin(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required",
                });
            }

            const existuser = await User.findOne({ email });

            if (!existuser) {
                return res.status(400).json({
                    success: false,
                    message: "Manager not found",
                });
            }

            let isCheck = await bcrypt.compare(password, existuser.password);

            if (!isCheck) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid Credentials",
                });
            }

            if (existuser.role == 'manager') {
                const token = jwt.sign(
                    {
                        id: existuser._id,
                        name: existuser.name,
                        email: existuser.email,
                        phone: existuser.phone,
                        role: existuser.role,
                    },
                    process.env.ADMIN_JWT_SECRECT,
                    { expiresIn: "1d" },
                );

                return res.status(200).json({
                    success: true,
                    message: "Manager logged in successfully",
                    data: {
                        id: existuser._id,
                        name: existuser.name,
                        email: existuser.email,
                        phone: existuser.phone,
                    },
                    token: token,
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }

}

module.exports = new ManagerController();