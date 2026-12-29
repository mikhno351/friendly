import style from '@src/style/components/modules/avatar.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

import { shapeClip, type MaterialShapeName } from 'material/core/shapes';

interface FriendlyAvatarProps extends ComponentPropsWithoutRef<'picture'> {
    alt?: string;
    src?: string;
    shapeName?: MaterialShapeName;
}

const FriendlyAvatar = ({ alt, src, shapeName = 'circle', className, style: externalStyle, ...props }: FriendlyAvatarProps) => {
    return (
        <picture {...props} className={Array.from([style.avatar, className]).filter(Boolean).join(' ')} style={{ ...externalStyle, clipPath: shapeClip(shapeName) }}>
            <img alt={alt} src={src} loading={'lazy'}/>
        </picture>
    );
};

export default FriendlyAvatar;