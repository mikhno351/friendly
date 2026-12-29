import style from '@src/style/components/modules/card-feed.module.scss';

import { useEffect, useRef, useState } from 'react';

import { Card } from 'material/react';
import type { CardElement } from 'material/elements';

import { shapeClip } from 'material/core/shapes';

import FriendlyMarkdown from '@src/components/elements/element-markdown';
import FriendlyDateTime from '@src/components/elements/element-date-time';

import type { Item } from '@src/domain/services/community/community-service';

interface FriendlyCardFeedProps {
    data: Item;
}

const FriendlyCardFeed = ({ data }: FriendlyCardFeedProps) => {
    const cardRef = useRef<CardElement>(null);

    const [userAvatar, setUserAvatar] = useState<string | null>(null);

    useEffect(() => {
        if (data.owner.avatar !== null) {
            setUserAvatar(__CONFIG__.apiBaseUrl + '/files/download/' + data.owner.avatar.id + '/' + data.owner.avatar.accessHash);
        }
    }, [data.owner.avatar]);

    return (
        <Card ref={cardRef} className={Array.from([style.card, 'material-card--flat']).join(' ')} role={'feed'}
              variant={'elevated'}>
            <div className={style.content}>
                <picture className={style.avatar} style={{ clipPath: shapeClip('circle') }}>
                    <img src={userAvatar ?? undefined} loading={'lazy'}/>
                </picture>
                <header className={style.header}>
                    <h6 role={'heading'} rel={'owner'}>{data.owner.nickname}</h6>
                    <FriendlyDateTime className={style.timestamp} date={data.instant}/>
                </header>
                <FriendlyMarkdown className={style.body}>{data.rich.markdown}</FriendlyMarkdown>
            </div>
        </Card>
    );
};

export default FriendlyCardFeed;