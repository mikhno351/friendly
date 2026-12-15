import style from '@src/style/layouts/main-layout.module.scss';

import { Outlet, useLocation, useNavigate } from 'react-router';

import { useTranslation } from 'react-i18next';

import { NavigationRail, NavigationRailItem } from 'material/react';

import appRoutes from '@src/data/app-routes';

const MainLayout = () => {
    const { t } = useTranslation();

    const navigate = useNavigate();
    const location = useLocation();

    const handleChange = (event: CustomEvent<{value: string}>) => {
        if (location.pathname != event.detail.value) {
            navigate(event.detail.value);
        }
    };

    return (
        <div className={style.layout}>
            <NavigationRail value={location.pathname} onChange={handleChange}>
                {appRoutes.filter(route => route.navigation).map(route => {
                    return (
                        <NavigationRailItem key={route.path} value={route.path} icon={route.navigation?.icon} selectedIcon={route.navigation?.selectedIcon}>
                            {t(route.navigation!.label)}
                        </NavigationRailItem>
                    );
                })}
            </NavigationRail>
            <Outlet/>
        </div>
    );
};

export default MainLayout;