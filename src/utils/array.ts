export const uniqueArray = (arr: any[]) => {
    return [...new Set(arr)];
};

export const flattenArray = (arr: any[]) => {
    return arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
};