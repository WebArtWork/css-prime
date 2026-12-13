import isObject from './isObject';

export default function nestedKeys(obj: object = {}, parentKey: string = ''): string[] {
    return Object.entries(obj).reduce<string[]>((o, [key, value]) => {
        const currentKey = parentKey ? `${parentKey}.${key}` : key;

        if (isObject(value)) {
            o = o.concat(nestedKeys(value, currentKey));
        } else {
            o.push(currentKey);
        }

        return o;
    }, []);
}
