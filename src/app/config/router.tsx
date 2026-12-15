import { createHashRouter } from 'react-router';

import SessionGuard from '@src/app/middleware/guard/SessionGuard';

import MainLayout from '@src/layouts/main-layout';

import appRoutes from '@src/data/app-routes';

const router = createHashRouter([
    {
        element: <SessionGuard/>,
        children: [
            {
                element: <MainLayout/>,
                children: appRoutes,
            },
        ],
    },
]);

export default router;
