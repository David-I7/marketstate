export function debounce<CallbackArgs>(
  callback: (...args: CallbackArgs[]) => void,
  milis: number = 500,
  ...callbackArgs: CallbackArgs[]
) {
  let timeoutId: NodeJS.Timeout;

  return () => {
    if (timeoutId) clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback(...callbackArgs);
    }, milis);
  };
}
