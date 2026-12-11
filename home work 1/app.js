function isValidNumber(phone) {
    return phone.length === 11 && phone.startsWith("+7");
}