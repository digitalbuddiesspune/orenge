import type { Request, Response, NextFunction } from 'express';
export type AuthPayload = {
    sub: string;
    email: string;
    role: string;
};
export type AuthedRequest = Request & {
    admin?: AuthPayload;
};
export declare function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void;
