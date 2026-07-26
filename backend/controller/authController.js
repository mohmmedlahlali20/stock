
import jwt from 'jsonwebtoken';
import User from './../model/User.js';


const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}


export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body
        const userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(400).json({ message: 'User already exist' })
        }
        const user = await User.create({ name, email, password, role })
        console.log("fuck", user)
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } catch (error) {
        res.status(500).json({ message: error.message })

    }
}


export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            })
        } else {
            res.status(401).json({ message: 'Invalid email or password' })
        }
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}



export const forgotPassword = async (req, res) => {

    try {
        const { email } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: "No account found with that email try another adress email please!!" })
        }

        const resetToken = user.getResetPasswordToken()

        await user.save({ validateBeforeSave: false })

        res.status(200).json({
            message: 'Password reset token generated successfully',
            resetToken: resetToken
        })

    } catch (error) {
        res.status(500).json({ message: error.message });

    }

}



export const resetPassword = async (req, res) => {
    try {
        const resetPasswordToken = crypto
            .createHash('sha256')
            .update(req.params.resettoken)
            .digest('hex')

        const user = await User.findOne({
            resetPasswordToken,
            resetPasswordExpire: { $gt: Date.now() }
        })

        if (!user) {
            return res.status(400).json({ message: "Invalid or expired reset token" })
        }
        user.password = req.body.password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
        res.status(200).json({
            message: 'Password reset successful',
            token
        })
    } catch (error) {
        res.status(500).json({ message: error.message })

    }
}