export default function getCSSVariableByRegex(variableRegex: RegExp): { name: string | undefined; value: string | undefined } | null {
    for (const sheet of document.styleSheets) {
        try {
            for (const rule of sheet.cssRules) {
                for (const property of (rule as CSSStyleRule).style) {
                    if (variableRegex.test(property)) {
                        return { name: property, value: (rule as CSSStyleRule).style.getPropertyValue(property).trim() };
                    }
                }
            }
        } catch {
            // Skip a sheet whose rules cannot be read (cross-origin) or that holds a rule without a style.
        }
    }

    return null;
}
