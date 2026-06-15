export const getJoiError = (error) => {
  if (!error) return '';

  return error.details.map((err) =>
    err.message.replace(/"/g, '')
  );
};