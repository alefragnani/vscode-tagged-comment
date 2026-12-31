/*---------------------------------------------------------------------------------------------
*  Copyright (c) Alessandro Fragnani. All rights reserved.
*  Licensed under the MIT License. See License.md in the project root for license information.
*--------------------------------------------------------------------------------------------*/

export async function selectTemplate(
    templates: Record<string, string>,
    fallback: string,
    pick: (names: string[]) => PromiseLike<string | undefined>
) {
    const names = Object.keys(templates ?? {}).filter(name => name.trim() && typeof templates[name] === "string");
    if (names.length === 0) {
        return { template: fallback, name: undefined };
    }
    const name = names.length === 1 ? names[0] : await pick(names);
    return name === undefined ? undefined : { template: templates[name], name };
}

export function renderTemplate(template: string, name: string | undefined, text: string, date: Date) {
    const values: Record<string, string> = {
        tag: name ?? "#tag",
        day: String(date.getDate()).padStart(2, "0"),
        month: String(date.getMonth() + 1).padStart(2, "0"),
        year: String(date.getFullYear()),
        enteredText: text
    };
    // Match only the template so that placeholders and dollar signs in user input stay literal.
    return template.replace(/#(day|month|year|enteredText|tag\b)/g, (_, key) => values[key]);
}
