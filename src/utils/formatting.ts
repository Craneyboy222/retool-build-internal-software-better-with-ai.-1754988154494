import winston from 'winston';

export const formatJSON = (data: any) => {
    try {
        return JSON.stringify(data, null, 2);
    } catch (error) {
        winston.error(`JSON formatting error: ${error.message}`);
        return '{}';
    }
};

export const capitalizeFirstLetter = (string: string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1);
};