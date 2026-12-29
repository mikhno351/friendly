import style from '@src/style/components/modules/markdown.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

import Markdown from 'react-markdown';

interface FriendlyMarkdownProps extends ComponentPropsWithoutRef<'div'>{
    className?: string;
    children?: string;
}

const FriendlyMarkdown = ({ className, children, ...props }: FriendlyMarkdownProps) => {
    return (
        <div {...props} className={Array.from([style.markdown, className]).filter(Boolean).join(' ')}>
            <Markdown>{children}</Markdown>
        </div>
    );
};

export default FriendlyMarkdown;