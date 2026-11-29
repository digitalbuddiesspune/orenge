import { Schema, model } from 'mongoose';
const adminSchema = new Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ['admin'], default: 'admin' },
}, { timestamps: true });
export const Admin = model('Admin', adminSchema);
