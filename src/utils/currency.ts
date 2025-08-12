import winston from 'winston';

export const formatCurrency = (amount: number, currency: string = 'USD') => {
    try {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency,
        }).format(amount);
    } catch (error) {
        winston.error(`Currency formatting error: ${error.message}`);
        return amount.toString();
    }
};