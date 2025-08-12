import moment from 'moment';

export const formatDate = (date: Date, format: string = 'YYYY-MM-DD') => {
    return moment(date).format(format);
};

export const addDays = (date: Date, days: number) => {
    return moment(date).add(days, 'days').toDate();
};

export const subtractDays = (date: Date, days: number) => {
    return moment(date).subtract(days, 'days').toDate();
};