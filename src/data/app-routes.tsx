import type { ReactNode } from 'react';

import iconHome from '@src/assets/icons/home_24dp.svg?raw';
import iconHomeFill from '@src/assets/icons/home_24dp_fill.svg?raw';
import iconPerson from '@src/assets/icons/person_24dp.svg?raw';
import iconPersonFill from '@src/assets/icons/person_24dp_fill.svg?raw';

interface Route {
    path: string;
    element: ReactNode;
    navigation?: {
        label: string;
        icon: string;
        selectedIcon?: string;
    };
}

/**
 * @deprecated
 */
const appRoutes: Route[] = [
    {
        path: '/',
        element: <h1>Home</h1>,
        navigation: {
            label: 'navigation.home',
            icon: iconHome,
            selectedIcon: iconHomeFill,
        }
    },
    {
        path: '/people',
        element: <h1>People</h1>,
        navigation: {
            label: 'navigation.people',
            icon: iconPerson,
            selectedIcon: iconPersonFill,
        }
    },
];

export default appRoutes;