import Toast from 'react-native-root-toast';

type ToastType = 'info' | 'success' | 'warning' | 'error';

export const showToast = (message: string, type: ToastType = 'info') => {
  Toast.show(message, {
    duration: Toast.durations.LONG,
    position: Toast.positions.TOP + 40,
    textColor: type === 'info' ? 'white' : type === 'success' ? 'white' : type === 'warning' ? 'black' : type === 'error' ? 'white' : 'white',
    backgroundColor: type === 'info' ? 'rgb(15, 23, 42)' : type === 'success' ? 'green' : type === 'warning' ? 'yellow' : type === 'error' ? 'red' : 'black'
  });
};
