import { Schema, model } from 'mongoose';
const siteSettingSchema = new Schema({
    key: { type: String, required: true, unique: true, trim: true },
    value: { type: Schema.Types.Mixed, required: true },
}, { timestamps: true });
export const SiteSetting = model('SiteSetting', siteSettingSchema);
