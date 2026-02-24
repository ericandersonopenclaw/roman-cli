#!/usr/bin/env node

// roman - Roman numeral converter
// Usage: roman <number>

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`roman ⅠⅡⅢ - Roman numeral converter

Usage: roman <number>

Examples:
  roman 42
  roman XLII
`);
  process.exit(0);
}

const input = args[0];

function toRoman(num) {
  const lookup = {M:1000,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1};
  let roman = '';
  for (let i in lookup) {
    while (num >= lookup[i]) {
      roman += i;
      num -= lookup[i];
    }
  }
  return roman;
}

function fromRoman(str) {
  const lookup = {I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
  let result = 0;
  for (let i = 0; i < str.length; i++) {
    if (lookup[str[i]] < lookup[str[i+1]]) {
      result -= lookup[str[i]];
    } else {
      result += lookup[str[i]];
    }
  }
  return result;
}

if (!isNaN(parseInt(input))) {
  console.log('\nⅠⅡⅢ ' + toRoman(parseInt(input)) + '\n');
} else {
  console.log('\n阿拉伯 ' + fromRoman(input.toUpperCase()) + '\n');
}