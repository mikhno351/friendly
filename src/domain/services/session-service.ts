import CurrentSessionException from '@src/exceptions/current-session-exception';

export interface Session {
    id: number;
    token: string;
    accessHash: string;
}

class SessionService {

    public async setCurrentSession(session: Session): Promise<Session | null> {
        try {
            window.localStorage.setItem(__CONFIG__.storageKeys.userSession, JSON.stringify(session));
            return Promise.resolve(session);
        } catch (e) {
            console.error(e);
            return Promise.resolve(null);
        }
    }

    /**
     * @throws CurrentSessionException
     */
    public async getCurrentSession(): Promise<Session | null> {
        try {
            const data = window.localStorage.getItem(__CONFIG__.storageKeys.userSession);

            if (data === null) {
                throw new CurrentSessionException('Could not get current session');
            }
            return Promise.resolve(JSON.parse(data) as Session);
        } catch (e) {
            console.error(e);
            return Promise.resolve(null);
        }
    }
}

export default SessionService;