// This file contains the pure transformation logic mimicking Angular Pipes

export const pipeFunctions = {
  // String
  upperCase: (str: string) => str.toUpperCase(),
  lowerCase: (str: string) => str.toLowerCase(),
  titleCase: (str: string) => str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()),
  sliceStr: (str: string, start: number, end?: number) => str.slice(start, end),
  truncate: (str: string, limit: number) => (str.length > limit ? str.substring(0, limit) + '...' : str),
  reverseStr: (str: string) => str.split('').reverse().join(''),
  slugify: (str: string) => str.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-'),
  stripHtml: (str: string) => str.replace(/<[^>]*>?/gm, ''),
  initials: (str: string) => str.split(' ').map((n) => n[0]).join('').toUpperCase(),
  mask: (str: string, visible: number) => str.slice(0, visible) + '*'.repeat(Math.max(0, str.length - visible)),
  
  // Number
  currency: (num: number, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(num),
  decimal: (num: number, digits: number) => num.toFixed(digits),
  percent: (num: number) => new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 2 }).format(num),
  fileSize: (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },
  ordinal: (n: number) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  },
  
  // Date
  dateShort: (date: string) => new Date(date).toLocaleDateString(),
  dateLong: (date: string) => new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
  timeAgo: (dateStr: string) => {
    const date = new Date(dateStr);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    return "Just now";
  },
  
  // Array
  sliceArray: (arr: any[], start: number, end?: number) => arr.slice(start, end),
  sort: (arr: string[]) => [...arr].sort(),
  shuffle: (arr: any[]) => [...arr].sort(() => Math.random() - 0.5),
  first: (arr: any[]) => arr[0],
  last: (arr: any[]) => arr[arr.length - 1],
  join: (arr: any[], separator: string) => arr.join(separator),
  filter: (arr: string[], query: string) => arr.filter(item => item.toLowerCase().includes(query.toLowerCase())),

  // JSON / Utility
  json: (obj: any) => JSON.stringify(obj, null, 2),
  keyValue: (obj: any) => Object.entries(obj).map(([key, value]) => ({ key, value })),
};
