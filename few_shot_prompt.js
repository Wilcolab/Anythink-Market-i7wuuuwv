const toCamelCase = require('./few_shot_prompt');

// few_shot_prompt.js

/**
 * Convert a string to camelCase.
 * Handles spaces, underscores, hyphens, mixed case, and other non-alphanumeric separators.
 *
 * Examples:
 *  toCamelCase('first name')    -> 'firstName'
 *  toCamelCase('user_id')       -> 'userId'
 *  toCamelCase('SCREEN_NAME')   -> 'screenName'
 *  toCamelCase('mobile-number') -> 'mobileNumber'
 *
 * @param {string} input
 * @returns {string}
 */
function toCamelCase(input) {
    if (typeof input !== 'string') return '';

    // Normalize: replace any sequence of non-alphanumeric characters with a single space,
    // trim edges, split on spaces, then lower-case and join with capitalization for subsequent words.
    const parts = input
        .trim()
        .replace(/[^a-zA-Z0-9]+/g, ' ')
        .split(/\s+/)
        .filter(Boolean);

    if (parts.length === 0) return '';

    const [first, ...rest] = parts;
    const firstPart = first.toLowerCase();
    const restParts = rest.map(w => {
        const lower = w.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    });

    return [firstPart, ...restParts].join('');
}

module.exports = toCamelCase;

/* Example usage:

console.log(toCamelCase('first name'));    // firstName
console.log(toCamelCase('user_id'));       // userId
console.log(toCamelCase('SCREEN_NAME'));   // screenName
console.log(toCamelCase('mobile-number')); // mobileNumber
*/
// few_shot_prompt.js

/**
 * Convert a string to camelCase.
 * Handles spaces, underscores, hyphens, mixed case, and other non-alphanumeric separators.
 *
 * Examples:
 *  toCamelCase('first name')    -> 'firstName'
 *  toCamelCase('user_id')       -> 'userId'
 *  toCamelCase('SCREEN_NAME')   -> 'screenName'
 *  toCamelCase('mobile-number') -> 'mobileNumber'
 *
 * @param {string} input
 * @returns {string}
 */
function toCamelCase(input) {
    if (typeof input !== 'string') return '';

    // Normalize: replace any sequence of non-alphanumeric characters with a single space,
    // trim edges, split on spaces, then lower-case and join with capitalization for subsequent words.
    const parts = input
        .trim()
        .replace(/[^a-zA-Z0-9]+/g, ' ')
        .split(/\s+/)
        .filter(Boolean);

    if (parts.length === 0) return '';

    const [first, ...rest] = parts;
    const firstPart = first.toLowerCase();
    const restParts = rest.map(w => {
        const lower = w.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    });

    return [firstPart, ...restParts].join('');
}

module.exports = toCamelCase;

/* Example usage:

console.log(toCamelCase('first name'));    // firstName
console.log(toCamelCase('user_id'));       // userId
console.log(toCamelCase('SCREEN_NAME'));   // screenName
console.log(toCamelCase('mobile-number')); // mobileNumber
*/