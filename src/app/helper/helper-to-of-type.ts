import { isArray } from './helper-is-of-type.ts';

export function toIterable<T>(value: T | T[]): T[]
{
    return isArray(value) ? value : [value];
}