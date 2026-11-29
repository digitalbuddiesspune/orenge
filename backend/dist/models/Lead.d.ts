import { Schema, type InferSchemaType } from 'mongoose';
export declare const LEAD_STATUSES: readonly ["New", "Contacted", "Qualified", "Demo Scheduled", "Proposal Sent", "Won", "Lost"];
export declare const LEAD_TYPES: readonly ["contact", "demo"];
declare const leadSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type LeadDocument = InferSchemaType<typeof leadSchema> & {
    _id: Schema.Types.ObjectId;
};
export declare const Lead: import("mongoose").Model<{
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    type: "contact" | "demo";
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: "" | "Yes" | "No" | "Under Development";
    budget: string;
    timeline: string;
    projectDescription: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes: string;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
