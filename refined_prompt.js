// refined_prompt.js
/**
 * Convert a string to camelCase.
 *
 * Behavior:
 * - Trims leading/trailing whitespace and returns an empty string for a blank input.
 * - Splits the input on any sequence of ASCII non-alphanumeric characters ([^A-Za-z0-9]+).
 *   Only ASCII letters and digits are considered part of tokens; other Unicode letters are treated as separators.
 * - Filters out empty tokens created by consecutive separators.
 * - Keeps short all-caps tokens (defined as tokens matching /^[A-Z0-9]+$/ with at least one A-Z and length <= 3)
 *   as acronyms and preserves their original uppercase form (e.g. "AWS", "2FA").
 * - For non-acronym tokens:
 *   - The first token is lowercased.
 *   - Each subsequent token is lowercased and then capitalized (first character uppercased).
 * - Numeric-only tokens are treated as tokens and appended to the result unchanged (consistent with acronym test).
 *
 * Edge cases:
 * - If trimming + splitting results in no tokens, returns an empty string.
 * - Only accepts JavaScript string inputs; null/undefined or non-string values throw a TypeError.
 * - The splitting uses an ASCII-only regex and therefore does not treat non-ASCII letters as alphanumeric.
 *
 * Examples:
 *   toCamelCase('first name')    // -> 'firstName'
 *   toCamelCase(' user_id ')     // -> 'userId'
 *   toCamelCase('SCREEN_NAME')   // -> 'screenName'
 *   toCamelCase('mobile-number') // -> 'mobileNumber'
 *   toCamelCase('AWS')           // -> 'AWS'      (preserved acronym)
 *   toCamelCase('API_response')  // -> 'apiResponse'
 *   toCamelCase('2FA required')  // -> '2FARequired'
 *   toCamelCase('')              // -> ''
 *
 * @function toCamelCase
 * @param {string} input - String to convert to camelCase. Leading/trailing whitespace is ignored.
 * @returns {string} The converted camelCase string (or empty string for blank inputs).
 * @throws {TypeError} If `input` is null, undefined, or not of type "string".
 */
 
/**
 * Convert a string to dot.case (lowercase tokens joined by dots).
 *
 * Behavior:
 * - Trims leading/trailing whitespace and returns an empty string for a blank input.
 * - Splits the input on any sequence of ASCII non-alphanumeric characters ([^A-Za-z0-9]+).
 *   Only ASCII letters and digits are considered part of tokens; other Unicode letters are treated as separators.
 * - Filters out empty tokens created by consecutive separators.
 * - Keeps short all-caps tokens (tokens matching /^[A-Z0-9]+$/ with at least one A-Z and length <= 3)
 *   as acronyms and preserves their original uppercase form (e.g. "AWS", "2FA").
 * - For non-acronym tokens, converts them to lowercase.
 * - Joins tokens with '.' characters.
 *
 * Edge cases:
 * - If trimming + splitting results in no tokens, returns an empty string.
 * - Only accepts JavaScript string inputs; null/undefined or non-string values throw a TypeError.
 * - The splitting uses an ASCII-only regex and therefore does not treat non-ASCII letters as alphanumeric.
 *
 * Examples:
 *   toDotCase('first name')    // -> 'first.name'
 *   toDotCase(' user_id ')     // -> 'user.id'
 *   toDotCase('SCREEN_NAME')   // -> 'screen.name'
 *   toDotCase('mobile-number') // -> 'mobile.number'
 *   toDotCase('AWS region')    // -> 'AWS.region' (acronym preserved)
 *   toDotCase('API_response')  // -> 'api.response'
 *   toDotCase('')              // -> ''
 *
 * @function toDotCase
 * @param {string} input - String to convert to dot.case. Leading/trailing whitespace is ignored.
 * @returns {string} The converted dot.case string (or empty string for blank inputs).
 * @throws {TypeError} If `input` is null, undefined, or not of type "string".
 */
function toCamelCase(input) {
    if (typeof input !== 'string') {
        throw new TypeError('toCamelCase expects a string');
    }

    const trimmed = input.trim();
    if (trimmed === '') return '';

    const parts = trimmed.split(/[^A-Za-z0-9]+/).filter(Boolean);
    if (parts.length === 0) return '';

    const isAcronym = (tok) => /^[A-Z0-9]+$/.test(tok) && /[A-Z]/.test(tok) && tok.length <= 3;
    const isNumeric = (tok) => /^[0-9]+$/.test(tok);

    return parts
        .map((part, idx) => {
            if (isNumeric(part)) return part;
            if (isAcronym(part)) return part;
            const lower = part.toLowerCase();
            if (idx === 0) return lower;
            return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join('');
}

function toCamelCase(input) {
    if (typeof input !== 'string') {
        const received = input === null ? 'null' : String(typeof input);
        throw new TypeError(`toCamelCase expects a string input; received ${received}`);
    }

    const trimmed = input.trim();
    if (trimmed === '') return '';

    // Split on any sequence of ASCII non-alphanumeric chars
    const parts = trimmed.split(/[^A-Za-z0-9]+/).filter(Boolean);
    if (parts.length === 0) return '';

    const isAcronym = (tok) => /^[A-Z0-9]+$/.test(tok) && /[A-Z]/.test(tok) && tok.length <= 3;
    const isNumeric = (tok) => /^[0-9]+$/.test(tok);

    return parts
        .map((part, idx) => {
            if (isNumeric(part)) return part;
            if (isAcronym(part)) return part;
            const lower = part.toLowerCase();
            if (idx === 0) return lower;
            return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join('');
}
// refined_prompt.js
/**
 * Convert a string to camelCase.
 *
 * Behavior:
 * - Trims leading/trailing whitespace and returns an empty string for a blank input.
 * - Splits the input on any sequence of ASCII non-alphanumeric characters ([^A-Za-z0-9]+).
 *   Only ASCII letters and digits are considered part of tokens; other Unicode letters are treated as separators.
 * - Filters out empty tokens created by consecutive separators.
 * - Keeps short all-caps tokens (defined as tokens matching /^[A-Z0-9]+$/ with at least one A-Z and length <= 3)
 *   as acronyms and preserves their original uppercase form (e.g. "AWS", "2FA").
 * - For non-acronym tokens:
 *   - The first token is lowercased.
 *   - Each subsequent token is lowercased and then capitalized (first character uppercased).
 * - Numeric-only tokens are treated as tokens and appended to the result unchanged (consistent with acronym test).
 *
 * Edge cases:
 * - If trimming + splitting results in no tokens, returns an empty string.
 * - Only accepts JavaScript string inputs; null/undefined or non-string values throw a TypeError.
 * - The splitting uses an ASCII-only regex and therefore does not treat non-ASCII letters as alphanumeric.
 *
 * Examples:
 *   toCamelCase('first name')    // -> 'firstName'
 *   toCamelCase(' user_id ')     // -> 'userId'
 *   toCamelCase('SCREEN_NAME')   // -> 'screenName'
 *   toCamelCase('mobile-number') // -> 'mobileNumber'
 *   toCamelCase('AWS')           // -> 'AWS'      (preserved acronym)
 *   toCamelCase('API_response')  // -> 'APIResponse'
 *   toCamelCase('2FA required')  // -> '2FARequired'
 *   toCamelCase('')              // -> ''
 *
 * @function toCamelCase
 * @param {string} input - String to convert to camelCase. Leading/trailing whitespace is ignored.
 * @returns {string} The converted camelCase string (or empty string for blank inputs).
 * @throws {TypeError} If `input` is null, undefined, or not of type "string".
 */
 
/**
 * Convert a string to dot.case (lowercase tokens joined by dots).
 *
 * Behavior:
 * - Trims leading/trailing whitespace and returns an empty string for a blank input.
 * - Splits the input on any sequence of ASCII non-alphanumeric characters ([^A-Za-z0-9]+).
 *   Only ASCII letters and digits are considered part of tokens; other Unicode letters are treated as separators.
 * - Filters out empty tokens created by consecutive separators.
 * - Keeps short all-caps tokens (tokens matching /^[A-Z0-9]+$/ with at least one A-Z and length <= 3)
 *   as acronyms and preserves their original uppercase form (e.g. "AWS", "2FA").
 * - For non-acronym tokens, converts them to lowercase.
 * - Joins tokens with '.' characters.
 *
 * Edge cases:
 * - If trimming + splitting results in no tokens, returns an empty string.
 * - Only accepts JavaScript string inputs; null/undefined or non-string values throw a TypeError.
 * - The splitting uses an ASCII-only regex and therefore does not treat non-ASCII letters as alphanumeric.
 *
 * Examples:
 *   toDotCase('first name')    // -> 'first.name'
 *   toDotCase(' user_id ')     // -> 'user.id'
 *   toDotCase('SCREEN_NAME')   // -> 'screen.name'
 *   toDotCase('mobile-number') // -> 'mobile.number'
 *   toDotCase('AWS region')    // -> 'AWS.region' (acronym preserved)
 *   toDotCase('API_response')  // -> 'API.response'
 *   toDotCase('')              // -> ''
 *
 * @function toDotCase
 * @param {string} input - String to convert to dot.case. Leading/trailing whitespace is ignored.
 * @returns {string} The converted dot.case string (or empty string for blank inputs).
 * @throws {TypeError} If `input` is null, undefined, or not of type "string".
 */
function toDotCase(input) {
    if (typeof input !== 'string') {
        const received = input === null ? 'null' : String(typeof input);
        throw new TypeError(`toDotCase expects a string input; received ${received}`);
    }

    const trimmed = input.trim();
    if (trimmed === '') return '';

    // Split on any sequence of ASCII non-alphanumeric chars
    const parts = trimmed.split(/[^A-Za-z0-9]+/).filter(Boolean);
    if (parts.length === 0) return '';

    const isAcronym = (tok) => /^[A-Z0-9]+$/.test(tok) && /[A-Z]/.test(tok) && tok.length <= 3;
    const isNumeric = (tok) => /^[0-9]+$/.test(tok);

    return parts
        .map((part) => {
            if (isNumeric(part)) return part;
            if (isAcronym(part)) return part;
            return part.toLowerCase();
        })
        .join('.');
}

function toCamelCase(input) {
    if (typeof input !== 'string') {
        const received = input === null ? 'null' : String(typeof input);
        throw new TypeError(`toCamelCase expects a string input; received ${received}`);
    }

    const trimmed = input.trim();
    if (trimmed === '') return '';

    // Split on any sequence of ASCII non-alphanumeric chars
    const parts = trimmed.split(/[^A-Za-z0-9]+/).filter(Boolean);
    if (parts.length === 0) return '';

    const isAcronym = (tok) => /^[A-Z0-9]+$/.test(tok) && /[A-Z]/.test(tok) && tok.length <= 3;
    const isNumeric = (tok) => /^[0-9]+$/.test(tok);

    return parts
        .map((part, idx) => {
            if (isNumeric(part)) return part;
            if (isAcronym(part)) return part;
            const lower = part.toLowerCase();
            if (idx === 0) return lower;
            return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join('');
}