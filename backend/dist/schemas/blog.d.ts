import { z } from 'zod';
export declare const blogBodySchema: z.ZodObject<{
    slug: z.ZodString;
    title: z.ZodString;
    excerpt: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    publishedDate: z.ZodOptional<z.ZodDate>;
    readTime: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    category: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    author: z.ZodObject<{
        name: z.ZodString;
        role: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        avatar: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        role: string;
        avatar: string;
    }, {
        name: string;
        role?: string | undefined;
        avatar?: string | undefined;
    }>;
    content: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    tags: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    coverImage: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    published: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    metaTitle: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    metaDescription: z.ZodDefault<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    title: string;
    category: string;
    published: boolean;
    coverImage: string;
    excerpt: string;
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
    publishedDate?: Date | undefined;
}, {
    slug: string;
    title: string;
    author: {
        name: string;
        role?: string | undefined;
        avatar?: string | undefined;
    };
    category?: string | undefined;
    published?: boolean | undefined;
    coverImage?: string | undefined;
    excerpt?: string | undefined;
    publishedDate?: Date | undefined;
    readTime?: string | undefined;
    content?: string[] | undefined;
    tags?: string[] | undefined;
    metaTitle?: string | undefined;
    metaDescription?: string | undefined;
}>;
export declare const blogUpdateSchema: z.ZodObject<{
    slug: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    excerpt: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    publishedDate: z.ZodOptional<z.ZodOptional<z.ZodDate>>;
    readTime: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    category: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    author: z.ZodOptional<z.ZodObject<{
        name: z.ZodString;
        role: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        avatar: z.ZodDefault<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        role: string;
        avatar: string;
    }, {
        name: string;
        role?: string | undefined;
        avatar?: string | undefined;
    }>>;
    content: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>>;
    tags: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>>;
    coverImage: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    published: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodBoolean>>>;
    metaTitle: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
    metaDescription: z.ZodOptional<z.ZodDefault<z.ZodOptional<z.ZodString>>>;
}, "strip", z.ZodTypeAny, {
    slug?: string | undefined;
    title?: string | undefined;
    category?: string | undefined;
    published?: boolean | undefined;
    coverImage?: string | undefined;
    excerpt?: string | undefined;
    publishedDate?: Date | undefined;
    readTime?: string | undefined;
    author?: {
        name: string;
        role: string;
        avatar: string;
    } | undefined;
    content?: string[] | undefined;
    tags?: string[] | undefined;
    metaTitle?: string | undefined;
    metaDescription?: string | undefined;
}, {
    slug?: string | undefined;
    title?: string | undefined;
    category?: string | undefined;
    published?: boolean | undefined;
    coverImage?: string | undefined;
    excerpt?: string | undefined;
    publishedDate?: Date | undefined;
    readTime?: string | undefined;
    author?: {
        name: string;
        role?: string | undefined;
        avatar?: string | undefined;
    } | undefined;
    content?: string[] | undefined;
    tags?: string[] | undefined;
    metaTitle?: string | undefined;
    metaDescription?: string | undefined;
}>;
