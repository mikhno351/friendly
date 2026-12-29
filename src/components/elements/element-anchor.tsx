import style from '@src/style/components/modules/anchor.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

const Anchor = ({ className, children, ...props }: ComponentPropsWithoutRef<'a'>) => {
    return (
        <a {...props} className={Array.from([style.anchor, className]).filter(Boolean).join(' ')}>{children}</a>
    );
};

export default Anchor;