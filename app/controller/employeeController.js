

const User = require("../models/user");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class EmployeeController {

    async EmployeeRegister(req, res) {
        try {
            const { name, email, phone, password } = req.body;

            if (!name || !email || !phone || !password) {
                return res.status(400).json({
                    success: false,
                    message: "All field are required",
                });
            }

            const existEmployee = await User.findOne({ email });

            if (existEmployee) {
                return res.status(400).json({
                    message: "Employee already exist",
                });
            }

            const salt = await bcrypt.genSalt(10);

            const hashPassword = await bcrypt.hash(password, salt);

            const userdata = new User({
                name,
                email,
                phone,
                password: hashPassword,
                role : "employee"
            });

            const result = await userdata.save();

            if (result) {
                return res.status(201).json({
                    success: true,
                    message: "Employee created successfully",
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

    async EmployeeLogin(req, res) {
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
                    message: "Employee not found",
                });
            }

            let isCheck = await bcrypt.compare(password, existuser.password);

            if (!isCheck) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid Credentials",
                });
            }

            if (existuser.role == 'employee') {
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
                    message: "Employee logged in successfully",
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

module.exports = new EmployeeController();