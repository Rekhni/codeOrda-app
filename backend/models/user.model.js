import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        default: "",
    },
    profileUrl: {
        type: String,
        default: "",
    },
    avatarUrl: {
        type: String,
        default: "",
    },
    likedProfiles: {
        type: [String],
        default: [],
    },
    likedBy: [
        {
            username: {
                type: String,
                required: true,
            },
            avatarUrl: {
                type: String,
            },
            likedDate: {
                type: Date,
                default: Date.now,
            },
        },
    ],
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;