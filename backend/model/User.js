import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
import crypto from 'crypto';


const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please provide your name'],
            trim: true
        },
        email: {
            type: String,
            required: [true, 'Please provide your email'],
            unique: true,
            trim: true,
            match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please provide a valid email address'],
            lowercase: true
        },
        password: {
            type: String,
            required: [true, 'Please provide your password'],
            minlength: [6, 'Password must be at least 6 characters long']
        },
        role: {
            type: String,
            enum: ['admin', 'user'],
            default: 'user'
        },
        resetPasswordToken: String,
        resetPasswordExpire: Date

    },
    {
        timestamps: true
    }
)



userSchema.pre('save', async function () {
    if (!this.isModified('password')) return ;
    const salt = await bcrypt.genSalt(10);    
    this.password = await bcrypt.hash(this.password, salt);
   

})


userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}


userSchema.methods.getResetPassowrdToken = function () {
    const resetToken = crypto.randomBytes(20).toString('hex');
    this.resetPasswordToken = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex')

    this.resetPasswordExpire = Date.now() + 10 * 60 * 1000
    return resetToken;
}

const User = mongoose.model('User', userSchema);

export default User;