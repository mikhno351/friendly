export interface Avatar {
    id: number;
    accessHash: string;
}

export interface User {
    id: number;
    accessHash: string;
    nickname: string;
    email: string | null;
    description: string;
    interests: string[];
    avatar: Avatar | null;
    socialLink: string;
    friendship: undefined; // Временно undefined
    isFrozen: boolean;
}