import style from '@src/style/components/modules/card-feed.module.scss';

import { useRef } from 'react';

import { Card, Divider } from 'material/react';
import type { CardElement } from 'material/elements';

import FriendlyMarkdown from '@src/components/elements/element-markdown';
import FriendlyDateTime from '@src/components/elements/element-date-time';
import FriendlyAvatar from '@src/components/elements/element-avatar';

import type { Item } from '@src/domain/services/community/community-service';
import type { Avatar } from '@src/domain/services/user/user-service';
import FileService from '@src/domain/services/file/file-service';
import FriendlyAvatarGroup from '@src/components/elements/groups/element-avatar-group';

interface FriendlyCardFeedProps {
    data: Item;
}

const fileService = new FileService();

const getAvatarUrl = (avatar?: Avatar | null) => {
    return avatar ? fileService.getFileUrl(avatar.id, avatar.accessHash) : undefined;
};

const FriendlyCardFeed = ({ data }: FriendlyCardFeedProps) => {
    const cardRef = useRef<CardElement>(null);

    const path = __CONFIG__.originalClientUrl + '/community/' + String(data.id) + '/replies';

    const userAvatar = getAvatarUrl(data.owner.avatar);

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
            <div className={style.replies} slot={'actions'}>
                <Divider/>
                <FriendlyAvatarGroup className={style.group} role={'group'}>
                    {data.replyPreviews.slice(-5).map(item => {
                        return (
                            <FriendlyAvatar key={item.id} src={getAvatarUrl(item.avatar)} size={'small'} title={item.nickname}/>
                        );
                    })}
                </FriendlyAvatarGroup>
            </div>
        </Card>
    );
};

export default FriendlyCardFeed;