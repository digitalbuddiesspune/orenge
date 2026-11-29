export declare function toId(doc: {
    toObject?: () => Record<string, unknown>;
    _id: {
        toString(): string;
    };
}): {
    id: string;
};
export declare function slugify(input: string): string;
