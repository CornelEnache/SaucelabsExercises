export function createRandomString(length: number): string {
  var result = '';
  var characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

export function isArraySortedAlphabetically(array: string[]): boolean {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i].localeCompare(array[i + 1]) > 0) return false;
  }
  return true;
}
export function isArraySortedReverseAlphabetically(array: string[]): boolean {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i].localeCompare(array[i + 1]) < 0) return false;
  }
  return true;
}

export function isArraySortedNumerically(array: number[]): boolean {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] > array[i + 1]) return false;
  }
  return true;
}

export function isArraySortedReverseNumerically(array: number[]): boolean {
  for (let i = 0; i < array.length - 1; i++) {
    if (array[i] < array[i + 1]) return false;
  }
  return true;
}

// Funcția modificată pentru array-uri globale
export function verifySortedArrayGlobal(
  array: string[] | number[],
  sortType: 'alphabetical' | 'numerical',
  order: 'asc' | 'desc' = 'asc'
): boolean {
  if (array.length <= 1) return true;

  if (sortType === 'alphabetical') {
    const stringArray = array as string[];
    const isSorted =
      order === 'asc'
        ? isArraySortedAlphabetically(stringArray)
        : isArraySortedReverseAlphabetically(stringArray);

    return isSorted;
  } else {
    const numberArray = array as number[];
    const isSorted =
      order === 'asc'
        ? isArraySortedNumerically(numberArray)
        : isArraySortedReverseNumerically(numberArray);

    return isSorted;
  }
}

export function expectArrayToBeSorted(
  array: string[] | number[],
  sortType: 'alphabetical' | 'numerical',
  order: 'asc' | 'desc' = 'asc'
) {
  const isSorted = verifySortedArrayGlobal(array, sortType, order);
  expect(isSorted, `Array is sorted ${order} ${sortType}ally`).to.be.true;
}
