export interface OperationsProvider {
    id: number;
    code: string;
    image: string;
    name: string;
}
export interface OperationsRawGame {
    id: string;
    name: string;
    media: string;
    provider: string;
    device?: string[];
    currencies?: string[];
}
export interface NormalizedOperationsGame {
    id: string;
    externalId: string;
    slug: string;
    title: string;
    tagline: string;
    category: 'Multiplayer Games' | 'Card Games' | 'Board Games' | 'Casual Games' | 'Game Engines' | 'Custom Games';
    thumbnail: string;
    bannerImage: string;
    shortDescription: string;
    fullOverview: string;
    gameplaySummary: string;
    features: string[];
    platforms: string[];
    multiplayer: boolean;
    maxPlayers: string;
    syncLatency: string;
    customizationOptions: string[];
    architectureHighlights: string[];
    adminCapabilities: string[];
    apiIntegrationPoints: string[];
    isFeatured: boolean;
    status: 'Production Ready' | 'SDK Ready' | 'Custom Engine';
    currencies: string[];
    devices: string[];
}
export declare function fetchOperationsGames(forceRefresh?: boolean): Promise<NormalizedOperationsGame[]>;
