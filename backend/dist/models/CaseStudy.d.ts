import { Schema, type InferSchemaType } from 'mongoose';
declare const caseStudySchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type CaseStudyDocument = InferSchemaType<typeof caseStudySchema> & {
    _id: Schema.Types.ObjectId;
};
export declare const CaseStudy: import("mongoose").Model<{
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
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
    results: import("mongoose").Types.DocumentArray<{
        metric: string;
        label: string;
    }, import("mongoose").Types.Subdocument<import("bson").ObjectId, any, {
        metric: string;
        label: string;
    }> & {
        metric: string;
        label: string;
    }>;
    techStack: string[];
    featuresDelivered: string[];
    coverImage: string;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
