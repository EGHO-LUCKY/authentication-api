const { Schema, model } = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new Schema ({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { 
        type: String, 
        required: true, 
        minlength: [6, "Password must be at least 6 characters long"],
        select: false
    },
    role: { type: String, enum: ["admin", "regular"], default: "regular" }
}, { timestamps: true })

userSchema.pre("save", async function () {
    try {
        const passwordHash = await bcrypt.hash(this.password, 10);
        this.password = passwordHash;

    } catch (err) {
        console.log("Password Hashing failed");
    }
});


module.exports = model('User', userSchema);