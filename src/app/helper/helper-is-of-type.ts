export function isString(value: unknown): value is string
{
    return typeof value === "string";
}

export function isArray(value: unknown): value is unknown[]
{
    return Array.isArray(value);
}

export function isStringNonEmpty(value: unknown): value is string
{
    return isString(value) && value.trim().length > 0;
}


export function isArrayNonEmpty(value: unknown): value is unknown[]
{
    return isArray(value) && value.length > 0;
}