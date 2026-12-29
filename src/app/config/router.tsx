import { createHashRouter, Navigate } from 'react-router';

import SessionGuard from '@src/app/middleware/guard/SessionGuard';

import MainLayout from '@src/layouts/main-layout';

import PageCommunity from '@src/pages/page-community';

const router = createHashRouter([
    {
        element: <SessionGuard/>,
        children: [
            {
                element: <MainLayout/>,
                children: [
                    {
                        path: __CONFIG__.routes.community.base,
                        element: <PageCommunity/>
                    }
                ]
            }
        ]
    },
    {
        path: '*',
        element: <Navigate to={__CONFIG__.routes.base} replace/>
    }
]);

export default router;
