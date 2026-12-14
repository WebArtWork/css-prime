import { $l } from '../helpers';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- part of the public API; use() returns nothing today
export default function useLocale(lang: string): any {
    return $l().use(lang);
}
