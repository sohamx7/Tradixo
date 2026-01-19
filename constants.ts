
import { GamingAccount } from './types';

export const MOCK_ACCOUNTS: GamingAccount[] = [
  {
    id: '1',
    game: 'Valorant',
    title: 'Immortal 3 Peak Account - All Agents',
    description: 'High end Valorant account with multiple premium skins (Vandal Prime, Phantom Oni). Full access.',
    price: 150,
    seller: 'VandalViper',
    imageUrl: 'https://picsum.photos/seed/valorant1/800/600',
    rank: 'Immortal 3',
    level: 145,
    features: ['All Agents', 'Full Email Access', 'No Bans'],
    createdAt: Date.now() - 3600000,
  },
  {
    id: '2',
    game: 'League of Legends',
    title: 'Diamond IV Account - OG Skins',
    description: 'Selling my main LoL account. Includes rare OG skins and 120+ champions.',
    price: 220,
    seller: 'SummonerX',
    imageUrl: 'https://picsum.photos/seed/lol1/800/600',
    rank: 'Diamond IV',
    level: 210,
    features: ['120+ Champions', 'PAX Skins', 'High MMR'],
    createdAt: Date.now() - 7200000,
  },
  {
    id: '3',
    game: 'Counter-Strike 2',
    title: 'Global Elite CS2 - Rare Knives',
    description: 'Clean CS2 account with Karambit Doppler and M9 Bayonet. Trusted seller.',
    price: 1200,
    seller: 'KnifeLord',
    imageUrl: 'https://picsum.photos/seed/cs2/800/600',
    rank: 'Global Elite',
    level: 40,
    features: ['Prime Status', 'Rare Skins', 'Medals'],
    createdAt: Date.now() - 86400000,
  },
  {
    id: '4',
    game: 'Genshin Impact',
    title: 'AR 58 - C6 Raiden + Signature',
    description: 'Ultra endgame Genshin account. Raiden Shogun C6 with Engulfing Lightning. All islands explored.',
    price: 450,
    seller: 'TeyvatTraveler',
    imageUrl: 'https://picsum.photos/seed/genshin/800/600',
    rank: 'AR 58',
    level: 58,
    features: ['C6 Raiden', '30+ Five Stars', '100% Exploration'],
    createdAt: Date.now() - 172800000,
  }
];

export const GAMES = ['Valorant', 'League of Legends', 'Counter-Strike 2', 'Genshin Impact', 'Overwatch 2', 'Roblox', 'Fortnite'];
