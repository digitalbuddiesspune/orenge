import { z } from 'zod';
export declare const caseStudyBodySchema: z.ZodObject<{
    slug: z.ZodString;
    title: z.ZodString;
    clientName: z.ZodString;
    clientIndustry: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    timeline: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    challenge: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    requirement: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    solution: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    results: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
        metric: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        metric: string;
        label: string;
    }, {
        metric: string;
        label: string;
    }>, "many">>>;
    techStack: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    featuresDelivered: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    coverImage: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    screenshots: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    published: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    sortOrder: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    timeline: string;
    slug: string;
    title: string;
    screenshots: string[];
    published: boolean;
    sortOrder: number;
    clientName: string;
    clientIndustry: string;
    challenge: string;
    requirement: string;
    solution: string;
    results: {
        metric: string;
        label: string;
    }[];
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
}, {
    slug: string;
    title: string;
    clientName: string;
    timeline?: string | undefined;
    screenshots?: string[] | undefined;
    published?: boolean | undefined;
    sortOrder?: number | undefined;
    clientIndustry?: string | undefined;
    challenge?: string | undefined;
    requirement?: string | undefined;
    solution?: string | undefined;
    results?: {
        metric: string;
        label: string;
    }[] | undefined;
    techStack?: string[] | undefined;
    featuresDelivered?: string[] | undefined;
    coverImage?: string | undefined;
}>;
export declare const caseStudyUpdateSchema: z.ZodObject<{
    slug: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    clientName: z.ZodOptional<z.ZodString>;
    clientIndustry: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    timeline: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    challenge: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    requirement: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    solution: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    results: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodObject<{
        metric: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        metric: string;
        label: string;
    }, {
        metric: string;
        label: string;
    }>, "many">>>>;
    techStack: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>>;
    featuresDelivered: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>>;
    coverImage: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    screenshots: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>>;
    published: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodBoolean>>>;
    sortOrder: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodNumber>>>;
}, "strip", z.ZodTypeAny, {
    timeline?: string | undefined;
    slug?: string | undefined;
    title?: string | undefined;
    screenshots?: string[] | undefined;
    published?: boolean | undefined;
    sortOrder?: number | undefined;
    clientName?: string | undefined;
    clientIndustry?: string | undefined;
    challenge?: string | undefined;
    requirement?: string | undefined;
    solution?: string | undefined;
    results?: {
        metric: string;
        label: string;
    }[] | undefined;
    techStack?: string[] | undefined;
    featuresDelivered?: string[] | undefined;
    coverImage?: string | undefined;
}, {
    timeline?: string | undefined;
    slug?: string | undefined;
    title?: string | undefined;
    screenshots?: string[] | undefined;
    published?: boolean | undefined;
    sortOrder?: number | undefined;
    clientName?: string | undefined;
    clientIndustry?: string | undefined;
    challenge?: string | undefined;
    requirement?: string | undefined;
    solution?: string | undefined;
    results?: {
        metric: string;
        label: string;
    }[] | undefined;
    techStack?: string[] | undefined;
    featuresDelivered?: string[] | undefined;
    coverImage?: string | undefined;
}>;
