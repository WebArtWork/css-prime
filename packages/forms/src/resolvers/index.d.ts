export interface ResolverOptions {
    sync?: boolean;
    raw?: boolean;
}

export interface ResolverResult<T> {
    values: T;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- errors hold the native error objects of each validation library
    errors: Record<string, any>;
}
