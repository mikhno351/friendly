import style from '@src/style/pages/page-community.module.scss';

import { useEffect, useState } from 'react';

import useSession from '@src/domain/context/session';

import FriendlyCardFeed from '@src/components/elements/element-card-feed';

import CommunityService, { type Item } from '@src/domain/services/community/community-service';

const PageCommunity = () => {
    const { session } = useSession();

    const [items, setItems] = useState<Item[]>([]);

    useEffect(() => {
        if (!session) {
            return;
        }

        const communityService = new CommunityService(session);

        (async () => {
            try {
                setItems((await communityService.getList()).data.data);
            } catch (error) {
                console.error('Failed to load community:', error);
            }
        })();
    }, [session]);

    return (
        <div className={style.page}>
            <section className={style.content}>
                {items.map((item) => {
                    return (
                        <FriendlyCardFeed key={item.id} data={item} />
                    );
                })}
            </section>
            {/*<Button className={style.button} variant={'tonal'} icon={iconArrowUpward}>{t('actions.anchor.scroll_to_top')}</Button>*/}
        </div>
    );
};

export default PageCommunity;