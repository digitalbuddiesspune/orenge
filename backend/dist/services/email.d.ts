type LeadMailPayload = {
    type: 'contact' | 'demo';
    fullName: string;
    businessEmail: string;
    phone?: string;
    companyName?: string;
    country: string;
    lookingFor?: string;
    gameTitle?: string;
    projectDescription?: string;
    message?: string;
};
export declare function notifySalesOfLead(lead: LeadMailPayload): Promise<void>;
export {};
