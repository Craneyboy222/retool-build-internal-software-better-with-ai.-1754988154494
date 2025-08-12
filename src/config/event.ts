/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 10,
  logLevel: 'info', // Options: 'debug', 'info', 'warn', 'error'
  eventTypes: ['USER_LOGIN', 'USER_LOGOUT', 'TOOL_CREATED', 'TOOL_UPDATED', 'CONNECTION_ESTABLISHED'],
  notification: {
    email: true,
    sms: false
  }
};