import style from '@src/style/components/modules/card-feed.module.scss';

import { useEffect, useRef } from 'react';
import { generatePath, useNavigate } from 'react-router';

import { Card } from 'material/react';
import type { CardElement } from 'material/elements';

import FriendlyMarkdown from '@src/components/elements/element-markdown';
import FriendlyDateTime from '@src/components/elements/element-date-time';
import FriendlyAvatar from '@src/components/elements/element-avatar';

import type { Item } from '@src/domain/services/community/community-service';

interface FriendlyCardFeedProps {
    data: Item;
}

const FriendlyCardFeed = ({ data }: FriendlyCardFeedProps) => {
    const cardRef = useRef<CardElement>(null);

    const navigate = useNavigate();

    const path = generatePath(__CONFIG__.routes.community.details, {
        id: String(data.id)
    });

    useEffect(() => {
        const card = cardRef.current;

        if (!card) {
            return;
        }

        const handleClick = (event: MouseEvent) => {
            event.preventDefault();
            navigate(path);
        };

        card.addEventListener('click', handleClick);

        return () => {
            card.removeEventListener('click', handleClick);
        };
    }, [navigate, path]);

    const userAvatar = data.owner.avatar ? `${__CONFIG__.apiBaseUrl}/files/download/${data.owner.avatar.id}/${data.owner.avatar.accessHash}` : undefined;

    // Почему не через slot? - Потому что
    return (
        <Card ref={cardRef} className={Array.from([style.card, 'material-card--flat']).join(' ')} role={'feed'}
              variant={'elevated'} href={path}>
            <div className={style.content}>
                <FriendlyAvatar className={style.avatar} src={userAvatar}/>
                <header className={style.header}>
                    <h6 role={'heading'} rel={'owner'}>{data.owner.nickname}</h6>
                    <FriendlyDateTime className={style.timestamp} date={data.instant}/>
                </header>
                <FriendlyMarkdown className={style.body}>{data.rich.markdown}</FriendlyMarkdown>
            </div>
            <div slot={'actions'}>
                {data.replyPreviews.map(item => {
                    return (
                        <span>{item.nickname}</span>
                    );
                })}
            </div>
        </Card>
    );
};

export default FriendlyCardFeed;