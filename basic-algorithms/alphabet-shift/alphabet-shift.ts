export function alphabetShift(text: string): string {
  return text.toLowerCase().split('').reduce((acc, char) => {
    const code = char.charCodeAt(0) + 1;
    return code > 122 ? acc + String.fromCharCode(97) : acc + String.fromCharCode(code);
  }, '');
}

