import { z } from 'zod';
export declare const contactLeadSchema: z.ZodObject<{
    fullName: z.ZodString;
    businessEmail: z.ZodString;
    phone: z.ZodEffects<z.ZodDefault<z.ZodOptional<z.ZodString>>, string, string | undefined>;
    companyName: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    companyWebsite: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    country: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    lookingFor: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    hasPlatform: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    budget: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    timeline: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    projectDescription: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    source: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    lookingFor: string;
    hasPlatform: string;
    budget: string;
    timeline: string;
    projectDescription: string;
    source: string;
}, {
    fullName: string;
    businessEmail: string;
    phone?: string | undefined;
    companyName?: string | undefined;
    companyWebsite?: string | undefined;
    country?: string | undefined;
    lookingFor?: string | undefined;
    hasPlatform?: string | undefined;
    budget?: string | undefined;
    timeline?: string | undefined;
    projectDescription?: string | undefined;
    source?: string | undefined;
}>;
export declare const demoLeadSchema: z.ZodObject<{
    fullName: z.ZodString;
    businessEmail: z.ZodString;
    phone: z.ZodEffects<z.ZodDefault<z.ZodOptional<z.ZodString>>, string, string | undefined>;
    companyName: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    companyWebsite: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    country: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    gameSlug: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    gameTitle: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    preferredDate: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    message: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    source: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    message: string;
    fullName: string;
    businessEmail: string;
    phone: string;
    companyName: string;
    companyWebsite: string;
    country: string;
    gameSlug: string;
    gameTitle: string;
    preferredDate: string;
    source: string;
}, {
    fullName: string;
    businessEmail: string;
    message?: string | undefined;
    phone?: string | undefined;
    companyName?: string | undefined;
    companyWebsite?: string | undefined;
    country?: string | undefined;
    gameSlug?: string | undefined;
    gameTitle?: string | undefined;
    preferredDate?: string | undefined;
    source?: string | undefined;
}>;
export declare const leadStatusSchema: z.ZodObject<{
    status: z.ZodEnum<["New", "Contacted", "Qualified", "Demo Scheduled", "Proposal Sent", "Won", "Lost"]>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes?: string | undefined;
}, {
    status: "New" | "Contacted" | "Qualified" | "Demo Scheduled" | "Proposal Sent" | "Won" | "Lost";
    notes?: string | undefined;
}>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
