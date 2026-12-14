import isElement from './isElement';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the value is a number, boolean or string; callers use it as any
export default function getAttribute(element: Element, name: string): any {
    if (isElement(element)) {
        const value = element.getAttribute(name);

        if (!isNaN(value as unknown as number)) {
            return +(value as string);
        }

        if (value === 'true' || value === 'false') {
            return value === 'true';
        }

        return value;
    }

    return undefined;
}
