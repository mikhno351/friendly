import { type ReactNode, useEffect, useState } from 'react';

import SessionService, { type Session } from '@src/domain/services/session-service';

import { SessionContext } from '../session';

const sessionService = new SessionService();

const SessionProvider = ({ children }: { children: ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initialize = async () => {
            try {
                const session = await sessionService.getCurrentSession();

                setSession(session);
            } catch (error) {
                console.error('Session initialization:', error);
            } finally {
                setLoading(false);
            }
        };

        initialize();
    }, []);

    return (
        <SessionContext.Provider value={{ session, loading, setSession }}>
            {children}
        </SessionContext.Provider>
    );
};

export default SessionProvider;