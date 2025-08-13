export const formatPhoneNumber = (phoneNumber: string): string => {
  const number = phoneNumber.startsWith("55")
    ? phoneNumber.slice(2)
    : phoneNumber;

  return number.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
};
