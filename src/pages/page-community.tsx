import style from '@src/style/pages/page-community.module.scss';

import CardFeed from '@src/components/elements/element-card-feed';

const PageCommunity = () => {
    return (
        <div className={style.page}>
            <CardFeed></CardFeed>
        </div>
    );
};

export default PageCommunity;