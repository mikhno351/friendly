import style from '@src/style/components/modules/avatar.module.scss';

import { match } from 'ts-pattern';

import { type ComponentPropsWithoutRef } from 'react';

import { shapeClip, type MaterialShapeName } from 'material/core/shapes';

export interface FriendlyAvatarProps extends ComponentPropsWithoutRef<'picture'> {
    alt?: string;
    src?: string;
    shapeName?: MaterialShapeName;
    size?: 'small' | 'normal';
}

const FriendlyAvatar = ({ alt, src, shapeName = 'circle', className, size = 'normal', style: externalStyle, ...props }: FriendlyAvatarProps) => {
    const sizeClass = match(size).with('small', () => style.small).otherwise(() => undefined);

    return (
        <picture {...props} className={Array.from([style.avatar, sizeClass, className]).filter(Boolean).join(' ')} style={{ ...externalStyle, clipPath: shapeClip(shapeName) }}>
            <img alt={alt} src={src} loading={'eager'}/>
        </picture>
    );
};

export default FriendlyAvatar;