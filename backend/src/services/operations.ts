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
  category:
    | 'Multiplayer Games'
    | 'Card Games'
    | 'Board Games'
    | 'Casual Games'
    | 'Game Engines'
    | 'Custom Games';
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

const CACHE_TTL_MS = 0;
let cachedGames: { data: NormalizedOperationsGame[]; expiresAt: number } | null = null;

function inferCategory(
  id: string,
  name: string,
): NormalizedOperationsGame['category'] {
  const hay = `${id} ${name}`.toLowerCase();
  if (/rummy|poker|teen\s?patti|teenpatti|ak47/.test(hay)) return 'Card Games';
  if (/ludo|snake/.test(hay)) return 'Board Games';
  if (/roulette|aviator|crash/.test(hay)) return 'Game Engines';
  return 'Casual Games';
}

function mapPlatforms(devices: string[] = []): string[] {
  const platforms = new Set<string>(['Web (HTML5/Canvas)']);
  if (devices.includes('desktop')) platforms.add('Desktop SDK');
  if (devices.includes('mobile')) {
    platforms.add('Android');
    platforms.add('iOS');
  }
  return Array.from(platforms);
}

function normalizeOperationsGame(raw: OperationsRawGame): NormalizedOperationsGame {
  const category = inferCategory(raw.id, raw.name);
  const devices = Array.isArray(raw.device) ? raw.device : ['desktop', 'mobile'];
  const currencies = Array.isArray(raw.currencies) ? raw.currencies : [];
  const slugBase = `live-${raw.id}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const isMultiplayer = category === 'Card Games' || category === 'Board Games';
  const featuredIds = new Set(['LUDO', 'TEENPATTI', 'POKERHOLDEM', 'PLINKO']);

  return {
    id: `op-${raw.id}`,
    externalId: raw.id,
    slug: slugBase,
    title: raw.name,
    tagline: `${category.replace(/s$/, '')} • ${currencies.join(', ') || 'Multi-Currency'} • ${devices.join(' & ')}`,
    category,
    thumbnail: raw.media || '',
    bannerImage: raw.media || '',
    shortDescription: `Production-ready ${raw.name} (${raw.id}) optimized for ${devices.join(' and ')} play with ${currencies.join(', ') || 'multi-currency'} support.`,
    fullOverview: `${raw.name} is an enterprise-ready ${category.toLowerCase().replace(/s$/, '')} title built for seamless desktop and mobile browser execution with instant wallet integration.`,
    gameplaySummary: `Responsive ${devices.join(' and ')} gameplay for ${raw.name}, featuring deterministic server outcomes, low-bandwidth asset loading, and seamless session state management.`,
    features: [
      `Game Code: ${raw.id}`,
      `Devices: ${devices.map((d) => d.charAt(0).toUpperCase() + d.slice(1)).join(', ')}`,
      currencies.length > 0 ? `Supported Currencies: ${currencies.join(', ')}` : 'Multi-Currency Ready',
      'Instant Seamless Wallet & Session Launch API',
    ],
    platforms: mapPlatforms(devices),
    multiplayer: isMultiplayer,
    maxPlayers: isMultiplayer ? '2 to 6 Players' : 'Single / Multi-Session',
    syncLatency: '< 35ms Real-time Sync',
    customizationOptions: [
      'Custom Brand Lobby & Operator Integration',
      'Configurable Currency & Table Limits',
    ],
    architectureHighlights: [
      'Authoritative Server-Side State & Instant Session API',
      'Cross-device responsive HTML5 runtime for desktop and mobile',
    ],
    adminCapabilities: [
      'Real-time Session & Round Telemetry',
      'Currency & Operator Access Controls',
    ],
    apiIntegrationPoints: [
      `Game Code: ${raw.id}`,
      'Seamless Wallet & Session Launch Endpoints',
    ],
    isFeatured: featuredIds.has(raw.id.toUpperCase()),
    status: 'Production Ready',
    currencies,
    devices,
  };
}

export async function fetchOperationsGames(forceRefresh = false): Promise<NormalizedOperationsGame[]> {
  if (!forceRefresh && cachedGames && Date.now() < cachedGames.expiresAt) {
    return cachedGames.data;
  }

  const partnerCode = process.env.PARTNER_CODE?.trim();
  const privateApiKey = process.env.PRIVATE_API_KEY?.trim();
  const baseUrl = (process.env.OPERATIONS_API_URL || 'https://operations.dpbossking.com').replace(/\/+$/, '');

  if (!partnerCode || !privateApiKey) {
    console.warn('[operations] PARTNER_CODE or PRIVATE_API_KEY missing; returning empty live games list');
    return cachedGames?.data ?? [];
  }

  try {
    const res = await fetch(`${baseUrl}/${encodeURIComponent(partnerCode)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Api-Key': privateApiKey,
      },
      body: JSON.stringify({ opType: 1071 }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      throw new Error(`Operations API returned HTTP ${res.status}`);
    }

    const payload = (await res.json()) as {
      status?: boolean;
      message?: OperationsRawGame[] | string;
    };

    if (!payload.status || !Array.isArray(payload.message)) {
      throw new Error(
        typeof payload.message === 'string'
          ? payload.message
          : 'Unexpected Operations API response format',
      );
    }

    const normalized = payload.message.map(normalizeOperationsGame);
    cachedGames = {
      data: normalized,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };
    return normalized;
  } catch (err) {
    console.error('[operations] Failed to fetch live games:', err);
    if (cachedGames) {
      return cachedGames.data;
    }
    throw err;
  }
}
