export function toId(doc) {
    const obj = typeof doc.toObject === 'function'
        ? doc.toObject()
        : { ...doc };
    const { _id, __v, ...rest } = obj;
    return {
        ...rest,
        id: _id.toString(),
    };
}
export function slugify(input) {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 120);
}
