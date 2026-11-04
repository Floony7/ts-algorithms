export async function mapAsyncLimit<T, U>(
  items: T[],
  callbackFn: (value: T) => Promise<U>,
  size: number = Infinity,
): Promise<U[]> {
  return new Promise((resolve, reject) => {
    const results: Array<U> = [];
    let resolved = 0;
    let nextIndex = 0;

    if (items.length === 0) {
      resolve(results);
      return;
    }

    const processItem = async (index: number) => {
      nextIndex++;
      try {
        // The scheduler only passes indices within items.length.
        const res = await callbackFn(items[index]!);
        resolved++;

        if (resolved === items.length) {
          resolve(results);
          return
        }

        if (nextIndex < items.length) {
          processItem(nextIndex);
        }

      } catch (error) {
        reject(error);
      }
    }

     for (let i = 0; i < Math.min(items.length, size); i++) {
    processItem(i);
  }
  })

}
