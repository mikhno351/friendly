import { Outlet } from 'react-router';

import useSession from '@src/domain/context/session';

import PageAuth from '@src/pages/page-auth';

const SessionGuard = () => {
    const { session, loading } = useSession();

    if (loading) {
        return null;
    } else if (session == null) {
        return <PageAuth/>;
    } else {
        return <Outlet/>;
    }
};

export default SessionGuard;