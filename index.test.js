const { validateStudent, validateEmail } = require('./index');

test('valid student details should return true', () => {
  expect(validateStudent('Olaore', '2026/12345')).toBe(true);
});

test('empty student details should return false', () => {
  expect(validateStudent('', '')).toBe(false);
});

test('valid email should return true', () => {
  expect(validateEmail('student@example.com')).toBe(true);
});

test('invalid email should return false', () => {
  expect(validateEmail('studentexample.com')).toBe(false);
});