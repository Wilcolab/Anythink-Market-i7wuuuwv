// /workspaces/Anythink-Market-i7wuuuwv/basic_prompt.js

/**
 * Convert a string to camelCase.
 * Examples:
 *   convertCamel("hello world") => "helloWorld"
 *   convertCamel("  Foo_bar-baz ") => "fooBarBaz"
 */
function convertCamel(input) {
    if (input == null) return '';
    const str = String(input).trim();
    const words = str.match(/[A-Za-z0-9]+/g);
    if (!words) return '';
    return words
        .map((w, i) => {
            const lower = w.toLowerCase();
            if (i === 0) return lower;
            return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join('');
}

module.exports = convertCamel;

// Example usage:
// const convertCamel = require('./basic_prompt');
// console.log(convertCamel("hello world")); // "helloWorld"