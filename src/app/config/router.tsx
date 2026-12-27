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
                        path: '/',
                        element: <PageCommunity/>
                    }
                ]
            }
        ]
    },
    {
        path: '*',
        element: <Navigate to="/" replace/>
    }
]);

export default router;
