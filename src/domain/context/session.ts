import { createContext, useContext } from 'react';

import type { Session } from '@src/domain/services/session-service';

interface SessionContextTypes {
    session: Session | null;
    loading: boolean;
    setSession: (session: Session | null) => void;
}

export const SessionContext = createContext<SessionContextTypes | null>(null);

const useSession = () => {
    const context = useContext(SessionContext);

    if (!context) {
        throw new Error('useSession must be used within SessionProvider.');
    }

    return context;
};

export default useSession;