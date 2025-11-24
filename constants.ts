import { PipeDef } from './types';
import { pipeFunctions } from './utils/pipes';

export const PIPE_EXAMPLES: PipeDef[] = [
  // --- String Pipes ---
  {
    id: 1,
    name: 'UpperCase',
    category: 'string',
    description: 'Transforms text to all upper case.',
    defaultInput: 'hello world from react',
    angularSyntax: '{{ value | uppercase }}',
    reactSyntax: 'value.toUpperCase()',
    transform: pipeFunctions.upperCase
  },
  {
    id: 2,
    name: 'LowerCase',
    category: 'string',
    description: 'Transforms text to all lower case.',
    defaultInput: 'HELLO WORLD FROM REACT',
    angularSyntax: '{{ value | lowercase }}',
    reactSyntax: 'value.toLowerCase()',
    transform: pipeFunctions.lowerCase
  },
  {
    id: 3,
    name: 'TitleCase',
    category: 'string',
    description: 'Capitalizes the first letter of each word.',
    defaultInput: 'the quick brown fox',
    angularSyntax: '{{ value | titlecase }}',
    reactSyntax: 'customFunction(value)',
    transform: pipeFunctions.titleCase
  },
  {
    id: 4,
    name: 'Slice (String)',
    category: 'string',
    description: 'Creates a new string from a start index to an end index.',
    defaultInput: 'Antidisestablishmentarianism',
    angularSyntax: '{{ value | slice:0:10 }}',
    reactSyntax: 'value.slice(0, 10)',
    transform: (inp, args) => pipeFunctions.sliceStr(inp, args.start, args.end),
    args: [
      { name: 'start', type: 'number', defaultValue: 0 },
      { name: 'end', type: 'number', defaultValue: 10 }
    ]
  },
  {
    id: 5,
    name: 'Truncate',
    category: 'string',
    description: 'Shortens a string to a specific length and adds ellipses.',
    defaultInput: 'This is a very long sentence that needs to be shortened significantly for the UI.',
    angularSyntax: '{{ value | truncate:20 }}',
    reactSyntax: 'truncate(value, 20)',
    transform: (inp, args) => pipeFunctions.truncate(inp, args.limit),
    args: [{ name: 'limit', type: 'number', defaultValue: 20 }]
  },
  {
    id: 6,
    name: 'Reverse String',
    category: 'string',
    description: 'Reverses the characters in a string.',
    defaultInput: 'Racecar',
    angularSyntax: '{{ value | reverse }}',
    reactSyntax: 'value.split("").reverse().join("")',
    transform: pipeFunctions.reverseStr
  },
  {
    id: 7,
    name: 'Slugify',
    category: 'string',
    description: 'Converts text into a URL-friendly slug.',
    defaultInput: 'React is Awesome & Cool!',
    angularSyntax: '{{ value | slugify }}',
    reactSyntax: 'slugify(value)',
    transform: pipeFunctions.slugify
  },
  {
    id: 8,
    name: 'Strip HTML',
    category: 'string',
    description: 'Removes HTML tags from a string.',
    defaultInput: '<p>This is <strong>bold</strong> text with a <a href="#">link</a>.</p>',
    angularSyntax: '{{ value | stripHtml }}',
    reactSyntax: 'value.replace(/<[^>]*>?/gm, "")',
    transform: pipeFunctions.stripHtml
  },
  {
    id: 9,
    name: 'Initials',
    category: 'string',
    description: 'Extracts initials from a name.',
    defaultInput: 'John Fitzgerald Kennedy',
    angularSyntax: '{{ value | initials }}',
    reactSyntax: 'getInitials(value)',
    transform: pipeFunctions.initials
  },
  {
    id: 10,
    name: 'Mask/Redact',
    category: 'string',
    description: 'Hides part of a string, useful for sensitive data.',
    defaultInput: '1234-5678-9012-3456',
    angularSyntax: '{{ value | mask:4 }}',
    reactSyntax: 'mask(value, 4)',
    transform: (inp, args) => pipeFunctions.mask(inp, args.visible),
    args: [{ name: 'visible', type: 'number', defaultValue: 4 }]
  },

  // --- Number Pipes ---
  {
    id: 11,
    name: 'Currency',
    category: 'number',
    description: 'Formats a number as currency.',
    defaultInput: 1234.56,
    angularSyntax: '{{ value | currency:"EUR" }}',
    reactSyntax: 'new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(value)',
    transform: (inp, args) => pipeFunctions.currency(Number(inp), args.currency),
    args: [{ name: 'currency', type: 'select', defaultValue: 'USD', options: ['USD', 'EUR', 'JPY', 'GBP'] }]
  },
  {
    id: 12,
    name: 'Decimal',
    category: 'number',
    description: 'Formats a number with a fixed number of decimal places.',
    defaultInput: 3.1415926535,
    angularSyntax: '{{ value | number:"1.0-2" }}',
    reactSyntax: 'value.toFixed(2)',
    transform: (inp, args) => pipeFunctions.decimal(Number(inp), args.digits),
    args: [{ name: 'digits', type: 'number', defaultValue: 2 }]
  },
  {
    id: 13,
    name: 'Percent',
    category: 'number',
    description: 'Formats a number as a percentage.',
    defaultInput: 0.854,
    angularSyntax: '{{ value | percent }}',
    reactSyntax: 'new Intl.NumberFormat("en", {style: "percent"}).format(value)',
    transform: pipeFunctions.percent
  },
  {
    id: 14,
    name: 'File Size',
    category: 'number',
    description: 'Converts bytes to a human-readable string.',
    defaultInput: 15728640,
    angularSyntax: '{{ value | fileSize }}',
    reactSyntax: 'formatBytes(value)',
    transform: pipeFunctions.fileSize
  },
  {
    id: 15,
    name: 'Ordinal',
    category: 'number',
    description: 'Converts a number to its ordinal string (1st, 2nd, etc.).',
    defaultInput: 42,
    angularSyntax: '{{ value | ordinal }}',
    reactSyntax: 'toOrdinal(value)',
    transform: pipeFunctions.ordinal
  },

  // --- Date Pipes ---
  {
    id: 16,
    name: 'Date (Short)',
    category: 'date',
    description: 'Basic date formatting.',
    defaultInput: '2023-12-25',
    angularSyntax: '{{ value | date:"shortDate" }}',
    reactSyntax: 'new Date(value).toLocaleDateString()',
    transform: pipeFunctions.dateShort
  },
  {
    id: 17,
    name: 'Date (Long)',
    category: 'date',
    description: 'Detailed date formatting.',
    defaultInput: '2024-01-01',
    angularSyntax: '{{ value | date:"fullDate" }}',
    reactSyntax: 'new Date(value).toLocaleDateString(undefined, { ...options })',
    transform: pipeFunctions.dateLong
  },
  {
    id: 18,
    name: 'Time Ago',
    category: 'date',
    description: 'Shows relative time from now.',
    defaultInput: new Date(Date.now() - 10000000).toISOString(),
    angularSyntax: '{{ value | timeAgo }}',
    reactSyntax: 'formatDistanceToNow(new Date(value)) // date-fns',
    transform: pipeFunctions.timeAgo
  },

  // --- Array Pipes ---
  {
    id: 19,
    name: 'Slice (Array)',
    category: 'array',
    description: 'Returns a subset of an array.',
    defaultInput: ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'],
    angularSyntax: '{{ list | slice:1:3 }}',
    reactSyntax: 'list.slice(1, 3)',
    transform: (inp, args) => pipeFunctions.sliceArray(inp, args.start, args.end),
    args: [
        { name: 'start', type: 'number', defaultValue: 1 },
        { name: 'end', type: 'number', defaultValue: 3 }
    ]
  },
  {
    id: 20,
    name: 'Sort',
    category: 'array',
    description: 'Sorts an array alphabetically.',
    defaultInput: ['Zebra', 'Apple', 'Mango', 'Banana'],
    angularSyntax: '{{ list | sort }}',
    reactSyntax: '[...list].sort()',
    transform: pipeFunctions.sort
  },
  {
    id: 21,
    name: 'Shuffle',
    category: 'array',
    description: 'Randomizes the order of an array.',
    defaultInput: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    angularSyntax: '{{ list | shuffle }}',
    reactSyntax: '[...list].sort(() => Math.random() - 0.5)',
    transform: pipeFunctions.shuffle
  },
  {
    id: 22,
    name: 'First',
    category: 'array',
    description: 'Gets the first element of an array.',
    defaultInput: ['First', 'Middle', 'Last'],
    angularSyntax: '{{ list | first }}',
    reactSyntax: 'list[0]',
    transform: pipeFunctions.first
  },
  {
    id: 23,
    name: 'Last',
    category: 'array',
    description: 'Gets the last element of an array.',
    defaultInput: ['Alpha', 'Beta', 'Omega'],
    angularSyntax: '{{ list | last }}',
    reactSyntax: 'list[list.length - 1]',
    transform: pipeFunctions.last
  },
  {
    id: 24,
    name: 'Join',
    category: 'array',
    description: 'Joins array elements into a string.',
    defaultInput: ['Red', 'Green', 'Blue'],
    angularSyntax: '{{ list | join:" - " }}',
    reactSyntax: 'list.join(" - ")',
    transform: (inp, args) => pipeFunctions.join(inp, args.separator),
    args: [{ name: 'separator', type: 'text', defaultValue: ' - ' }]
  },
  {
    id: 25,
    name: 'Filter',
    category: 'array',
    description: 'Filters array based on a search string.',
    defaultInput: ['Apple', 'Banana', 'Avocado', 'Cherry'],
    angularSyntax: '{{ list | filter:"A" }}',
    reactSyntax: 'list.filter(i => i.includes("A"))',
    transform: (inp, args) => pipeFunctions.filter(inp, args.query),
    args: [{ name: 'query', type: 'text', defaultValue: 'A' }]
  },

  // --- JSON / Utility ---
  {
    id: 26,
    name: 'JSON',
    category: 'json',
    description: 'Converts an object to a formatted JSON string.',
    defaultInput: { name: 'React', version: 18, awesome: true },
    angularSyntax: '{{ value | json }}',
    reactSyntax: 'JSON.stringify(value, null, 2)',
    transform: pipeFunctions.json
  },
  {
    id: 27,
    name: 'KeyValue',
    category: 'utility',
    description: 'Transforms an Object into an array of key-value pairs.',
    defaultInput: { id: 1, title: 'Learn React', completed: false },
    angularSyntax: '{{ object | keyvalue }}',
    reactSyntax: 'Object.entries(object)',
    transform: pipeFunctions.keyValue
  },
  {
    id: 28,
    name: 'Async (Simulated)',
    category: 'utility',
    description: 'Resolves a promise and renders the result. (Simulated delay here).',
    defaultInput: 'Fetched Data',
    angularSyntax: '{{ promise | async }}',
    reactSyntax: 'const { data } = useAsync(promise)',
    transform: (inp) => inp // UI handles the delay simulation
  },
  {
    id: 29,
    name: 'Pluralize (I18n)',
    category: 'utility',
    description: 'Selects string based on a numeric value.',
    defaultInput: 1,
    angularSyntax: '{{ count | i18nPlural:mapping }}',
    reactSyntax: 'count === 1 ? "item" : "items"',
    transform: (inp) => {
      const n = Number(inp);
      return n === 0 ? 'No items' : n === 1 ? '1 item' : `${n} items`;
    }
  },
  {
    id: 30,
    name: 'Default / Fallback',
    category: 'utility',
    description: 'Provides a default value if input is null/undefined/empty.',
    defaultInput: '',
    angularSyntax: '{{ value || "Default" }}', // or custom pipe
    reactSyntax: 'value || "Default Value"',
    transform: (inp) => inp || 'Default Value'
  }
];
