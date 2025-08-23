function isValidate(phoneNumber) {
  // Regex for Iranian mobile numbers:
  // - Starts with 09
  // - Followed by 1, 3, or other valid prefixes (e.g., 90, 91, 92, 93, 94, 98, 99)
  // - Followed by 8 digits
  const iranMobileRegex = /^(0|\+98)?(9\d{9})$/;

  return iranMobileRegex.test(phoneNumber);
}
export { isValidate };
