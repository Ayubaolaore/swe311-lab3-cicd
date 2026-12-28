function validateStudent(name, matricNumber) {
  return name.trim() !== '' && matricNumber.trim() !== '';
}

function validateEmail(email) {
  return email.includes('@');
}

module.exports = { validateStudent, validateEmail };
