// Permutations
export function permutations(str: string) {
  const result: string[] = [];
  const len = str.length;
  
  if (len === 0) {
    result.push('');
    return result;
  }
  
  for (let i = 0; i < len; i++) {
    const firstChar = str[i];
    const restOfString = `${str.slice(0, i)}${str.slice(i + 1)}`
    const subPermutations = permutations(restOfString);
    
    for (let j = 0; j < subPermutations.length; j++) {
      const resultString = `${firstChar}${subPermutations[j]}`;
      result.push(resultString)
    }
  }
  
  return result;
}