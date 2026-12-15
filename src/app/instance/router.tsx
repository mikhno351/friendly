import { createHashRouter } from 'react-router';

import SessionGuard from '@src/app/middleware/guard/SessionGuard';

import PageHome from '@src/pages/page-home';

const router = createHashRouter([
    {
        element: <SessionGuard/>,
        children: [
            {
                path: '/',
                element: <PageHome/>,
            },
        ],
    },
]);

export default router;
