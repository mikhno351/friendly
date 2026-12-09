export interface Session {
    id: number;
    token: string;
    accessHash: string;
}

class SessionService {

    public getCurrentSession(): Session {
        return {} as Session;
    }
}

export default SessionService;