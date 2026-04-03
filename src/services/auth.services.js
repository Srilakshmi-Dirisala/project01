const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const registerModel = require('../models/auth.models');
const loginServices = async (req) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return {
                status: 400,
                message: "Email and password are required",
                data: []
            };
        }

        // Find user by email
        console.log("Found email:", email);
        const user = await registerModel.findOne({ email });
        console.log("Found user:", user);
        if (!user) {
            return {
                status: 401,
                message: "Invalid email or password",
                data: []
            };
        }

        // Compare password
        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return {
                status: 401,
                message: "Invalid email or password",
                data: []
            };
        }

        // Generate JWT token
        // const token = jwt.sign(
        //     { userId: user._id, email: user.email },
        //     process.env.TOKEN_KEY,
        //     { expiresIn: "1h" }
        // );
        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email,
                role: user.role   //  include role
            },
            process.env.TOKEN_KEY,
            { expiresIn: "1h" }
        );
console.log("userName",user.name);

        return {
            status: 200,
            message: "Sign in successful",
            data: {
                token,
                email: user.email,
                role: user.role,
                userId: user._id,
                name: user.name,
                adminUserId: user.adminUserId
            }
        };

    } catch (error) {
        console.error("Login error:", error);
        return {
            status: 500,
            message: "Internal server error",
            data: []
        };
    }
};
const registerServices = async (req) => {
    try {
        const { email, password, role,name } = req.body;

        if (!email || !password) {
            return {
                status: 400,
                message: "Email and password are required",
                data: []
            };
        }

        const existingUser = await registerModel.findOne({ email });
        if (existingUser) {
            return {
                status: 409,
                message: "User already exists",
                data: []
            };
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("role",role);
        
        const allowedRoles = ["admin", "superAdmin", "clinic","hospital"];
const userRole = allowedRoles.includes(role) ? role : "clinic";
console.log("userRole",userRole);
        const user = new registerModel({
            email,
            password: hashedPassword,
            role: userRole,
            name: name || null
        });

        const savedUser = await user.save();

        return {
            status: 201,
            message: "Sign up successful",
            data: {
                email: savedUser.email,
                role: savedUser.role,
                userId: savedUser._id,
                name: savedUser.name
            }
        };

    } catch (error) {
        console.error("Register error:", error);
        return {
            status: 500,
            message: "Internal server error",
            data: []
        };
    }
};

const forgetPasswordServices = async (req) => {
    try {
        const { email } = req.body;

        // Validate input
        if (!email) {
            return {
                status: 400,
                message: "Email is required",
                data: []
            };
        }

        // Check if user exists
        const user = await registerModel.findOne({ email });
        if (!user) {
            return {
                status: 404,
                message: "User not found",
                data: []
            };
        }

        // Static OTP (as requested)
        const otp = 45678;

        // OPTIONAL: store OTP in DB (recommended)
        user.resetOtp = otp;
        user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes
        await user.save();

        // TODO: Send OTP via email (later)
        // sendEmail(email, otp);

        return {
            status: 200,
            message: "OTP sent successfully",
            data: {
                email,
                otp
            }
        };

    } catch (error) {
        console.error("Forget Password error:", error);
        return {
            status: 500,
            message: "Internal server error",
            data: []
        };
    }
};
const resetPasswordServices = async (req) => {
    try {
        const { email, otp, newPassword } = req.body;

        // Validate input
        if (!email || !otp || !newPassword) {
            return {
                status: 400,
                message: "Email, OTP, and new password are required",
                data: []
            };
        }

        // Find user
        const user = await registerModel.findOne({ email });
        if (!user) {
            return {
                status: 404,
                message: "User not found",
                data: []
            };
        }

        // Validate OTP
        if (
            user.resetOtp !== Number(otp) ||
            !user.otpExpiry ||
            user.otpExpiry < Date.now()
        ) {
            return {
                status: 401,
                message: "Invalid or expired OTP",
                data: []
            };
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password & clear OTP
        user.password = hashedPassword;
        user.resetOtp = null;
        user.otpExpiry = null;

        await user.save();

        return {
            status: 200,
            message: "Password reset successful",
            data: []
        };

    } catch (error) {
        console.error("Reset Password error:", error);
        return {
            status: 500,
            message: "Internal server error",
            data: []
        };
    }
};

module.exports = {
    loginServices, registerServices, forgetPasswordServices, resetPasswordServices
}