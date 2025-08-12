import EventEmitter from 'events';

class AppEventEmitter extends EventEmitter {}

const appEventEmitter = new AppEventEmitter();

appEventEmitter.on('error', (error) => {
  console.error('Global error event:', error);
});

export const emitEvent = (eventName: string, data: any) => {
  appEventEmitter.emit(eventName, data);
};

export const onEvent = (eventName: string, listener: (data: any) => void) => {
  appEventEmitter.on(eventName, listener);
};

export const removeEventListener = (eventName: string, listener: (data: any) => void) => {
  appEventEmitter.removeListener(eventName, listener);
};

export default appEventEmitter;