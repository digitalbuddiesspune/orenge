import { Schema, type InferSchemaType } from 'mongoose';
declare const blogPostSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type BlogPostDocument = InferSchemaType<typeof blogPostSchema> & {
    _id: Schema.Types.ObjectId;
};
export declare const BlogPost: import("mongoose").Model<{
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
    publishedDate: NativeDate;
    readTime: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    content: string[];
    tags: string[];
    metaTitle: string;
    metaDescription: string;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export {};
