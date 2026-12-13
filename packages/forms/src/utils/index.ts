import { isObject } from '@wawjs/css-prime-utils';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- form values of any shape pass through unchanged
export const toValues = (value: any, name?: string) => {
    if (name) {
        return isObject(value) && Object.hasOwn(value, name) ? value : { [name]: value };
    }

    return value;
};
