export default function getSelection(): string | undefined {
    if (window.getSelection) return (window.getSelection() as Selection).toString();
    else if (document.getSelection) return (document.getSelection() as Selection).toString();

    return undefined;
}
