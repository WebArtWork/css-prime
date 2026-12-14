import { $l } from '../helpers';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- translation messages are user-defined values of any shape
export default function defineLocale(lang: string, locale: any = {}): any {
    return $l().define(lang, locale);
}
