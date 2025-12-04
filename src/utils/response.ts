export const success = (message: string, data: any = null) => ({
  success: true,
  message,
  data,
});

export const error = (message: string) => ({
  success: false,
  message,
});
