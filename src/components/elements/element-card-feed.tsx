import style from '@src/style/components/card-feed.module.scss';

import { useEffect, useRef } from 'react';

import type { CardElement } from 'material/elements';

import { Card } from 'material/react';

import { shapeClip } from 'material/core/shapes';

const CardFeed = () => {
    const cardRef = useRef<CardElement>(null);

    useEffect(() => {
        console.debug(cardRef?.current);
    }, []);

    return (
        <Card ref={cardRef} className={Array.from([style.card, 'material-card--flat']).join(' ')} variant={'elevated'}>
            <div className={style.content}>
                <picture className={style.picture} style={{ clipPath: shapeClip('circle') }}>
                    <img src={'https://i.ibb.co/nq72S9mf/xd5-HS-55-XK-6el-XDQrjp-NY1-D1l1-GMihx-Gst-Upz-Ev-WYzxgu.jpg'}/>
                </picture>
                <aside>
                    <article>
                        <p>саша сок</p>
                        <span>2 days ago</span>
                    </article>
                    <article>
                        <span>Я думаю дропну этот аккаунт в 2027 году, потому что в френдли будут встроенные фичи для мультиакков</span>
                        <picture>
                            <img src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaKbQdhSReq6H-kvi4iXv3aTmxeQ21hHmqOCCRfsKx8DZzawuZVfBRaiI&s=10'}/>
                        </picture>
                    </article>
                </aside>
            </div>
        </Card>
    );
};

export default CardFeed;