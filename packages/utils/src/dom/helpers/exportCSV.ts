import saveAs from './saveAs';

type LegacyNavigator = Navigator & { msSaveOrOpenBlob?: (blob: Blob, defaultName?: string) => boolean };

export default function exportCSV(csv: unknown, filename: string): void {
    const blob = new Blob([csv as BlobPart], {
        type: 'application/csv;charset=utf-8;'
    });

    if ((window.navigator as LegacyNavigator).msSaveOrOpenBlob) {
        (navigator as LegacyNavigator).msSaveOrOpenBlob?.(blob, filename + '.csv');
    } else {
        const isDownloaded = saveAs({ name: filename + '.csv', src: URL.createObjectURL(blob) });

        if (!isDownloaded) {
            csv = 'data:text/csv;charset=utf-8,' + csv;
            window.open(encodeURI(csv as string));
        }
    }
}
