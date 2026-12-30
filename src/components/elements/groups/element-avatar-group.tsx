import style from '@src/style/components/modules/groups/avatar-group.module.scss';

import type { ComponentPropsWithoutRef, ReactElement } from 'react';

import FriendlyAvatar, { type FriendlyAvatarProps } from '@src/components/elements/element-avatar';

type Children = ReactElement<FriendlyAvatarProps, typeof FriendlyAvatar>;

interface FriendlyAvatarGroupProps extends ComponentPropsWithoutRef<'div'> {
    children?: Children | Children[];
}

const FriendlyAvatarGroup = ({ className, children, ...props }: FriendlyAvatarGroupProps) => {
    return (
        <div {...props} className={Array.from([style.group, className]).filter(Boolean).join(' ')}>
            {children}
        </div>
    );
};

export default FriendlyAvatarGroup;