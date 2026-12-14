/* eslint-disable @typescript-eslint/no-explicit-any -- this resolver passes schemas, options and errors of a third-party validation library through untyped */
import { toValues } from '@wawjs/css-prime-forms/utils';
import { isNotEmpty } from '@wawjs/css-prime-utils';
import type { Struct } from 'superstruct';
import type { ResolverOptions, ResolverResult } from '..';

export const superStructResolver =
    <T>(schema: Struct<T>, schemaOptions?: any, resolverOptions?: ResolverOptions) =>
    async ({ values, name }: any): Promise<ResolverResult<T>> => {
        const { raw = false } = resolverOptions || {};

        const [errors, data] = schema.validate(values, schemaOptions);

        if (errors) {
            return {
                values: toValues(undefined, name),
                errors: errors.failures().reduce((acc: Record<string, any[]>, error: any) => {
                    const pathKey = isNotEmpty(error.path) ? error.path.join('.') : name;

                    if (pathKey) {
                        acc[pathKey] ||= [];
                        acc[pathKey].push(error);
                    }

                    return acc;
                }, {})
            };
        }

        return {
            values: toValues(raw ? values : data, name),
            errors: {}
        };
    };
