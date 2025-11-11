// chain_prompt.js
function toKebabCase(input) {
    if (typeof input !== 'string') return '';

    // Normalize: trim, decompose Unicode and remove diacritics
    let normalized = input.trim().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

    // Replace non-alphanumeric characters with a single space and collapse spaces
    normalized = normalized.replace(/[^A-Za-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');

    if (normalized === '') return '';

    // Convert to camelCase
    const words = normalized.split(' ');
    const camel = words
        .map((w, i) => {
            w = w.toLowerCase();
            return i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1);
        })
        .join('');

    // Convert camelCase to kebab-case
    const kebab = camel.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

    return kebab;
}

module.exports = toKebabCase;