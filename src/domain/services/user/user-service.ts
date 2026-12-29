export interface User {
    id: number;
    accessHash: string;
    nickname: string;
    email: string | null;
    description: string;
    interests: string[];
    avatar: {
        id: number;
        accessHash: string;
    } | null;
    socialLink: string;
    friendship: undefined; // Временно undefined
    isFrozen: boolean;
}