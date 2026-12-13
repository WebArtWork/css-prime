import { $l } from '../helpers';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- translation messages are user-defined values of any shape
export default function updateLocale(lang: string, locale: Record<string, any> = {}): any {
    return $l().update(lang, locale);
}
