import style from '@src/style/layouts/main-layout.module.scss';

import { Outlet, useLocation, useNavigate } from 'react-router';

import { useTranslation } from 'react-i18next';

import { ExtendedFab, NavigationRail, NavigationRailItem } from 'material/react';

import iconAdd from '@src/assets/icons/add_24dp.svg?raw';
import iconHome from '@src/assets/icons/home_24dp.svg?raw';
import iconHomeFill from '@src/assets/icons/home_24dp_fill.svg?raw';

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
            <NavigationRail value={location.pathname} onChange={handleChange} expanded={false} noToggle>
                <ExtendedFab slot={'header'} icon={iconAdd}>{t('actions.post.add')}</ExtendedFab>
                <NavigationRailItem key={'/'} value={'/'} icon={iconHome} selectedIcon={iconHomeFill}>
                    {t('navigation.community')}
                </NavigationRailItem>
            </NavigationRail>
            <Outlet/>
        </div>
    );
};

export default MainLayout;