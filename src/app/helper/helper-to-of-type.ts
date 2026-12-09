import { isArray, isString } from './helper-is-of-type';

export function toIterable<T>(value: T | T[]): T[]
{
    return isArray(value) ? value : [value];
}

export function toNumber(value: unknown): number
{
    if (isString(value)) {
        return Number(value.replace(/\D/g, ''));
    } else {
        return 0;
    }
}