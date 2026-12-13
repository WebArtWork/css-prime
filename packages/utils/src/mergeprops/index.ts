import { cn } from '../classnames';
import { isFunction } from '../object';

type Props = Record<string, unknown>;

function _mergeProps({ skipUndefined = false }, ...props: unknown[]): object | undefined {
    return props?.reduce<Props>((merged, ps = {}) => {
        const source = ps as Props;

        for (const key in source) {
            const value = source[key];

            if (skipUndefined && value === undefined) continue;

            if (key === 'style') {
                merged['style'] = { ...(merged['style'] as object), ...(source['style'] as object) };
            } else if (key === 'class' || key === 'className') {
                merged[key] = cn(merged[key], source[key]);
            } else if (isFunction(value)) {
                const fn = merged[key] as ((...args: unknown[]) => unknown) | undefined;

                merged[key] = fn
                    ? (...args: unknown[]) => {
                          fn(...args);
                          value(...args);
                      }
                    : value;
            } else {
                merged[key] = value;
            }
        }

        return merged;
    }, {});
}

export function mergeProps(...props: unknown[]): object | undefined {
    return _mergeProps({ skipUndefined: false }, ...props);
}

export function mergeDefaultProps(...props: unknown[]): object | undefined {
    return _mergeProps({ skipUndefined: true }, ...props);
}
