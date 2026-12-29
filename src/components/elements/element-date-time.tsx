import type { ComponentPropsWithoutRef } from 'react';

import dayjs from 'dayjs';

import relativeTime from 'dayjs/plugin/relativeTime';
import utc from 'dayjs/plugin/utc';

import 'dayjs/locale/en';

dayjs.extend(relativeTime);
dayjs.extend(utc);

interface FriendlyDateTimeProps extends ComponentPropsWithoutRef<'time'>{
    date: string | Date | number;
}

const FriendlyDateTime = ({ date, ...props }: FriendlyDateTimeProps) => {
    const dateTime = dayjs(date).local();

    return (
        <time {...props} dateTime={dateTime.toISOString()}>
            {dateTime.fromNow()}
        </time>
    );
};

export default FriendlyDateTime;