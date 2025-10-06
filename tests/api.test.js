const NumberToWordsConverter = require('../src/numberConverter');

describe('Number to Words Converter', () => {
  // Basic numbers
  test('converts zero', () => {
    expect(NumberToWordsConverter.convert(0)).toBe("Zero");
  });

  test('converts single digits', () => {
    expect(NumberToWordsConverter.convert(1)).toBe("One");
    expect(NumberToWordsConverter.convert(5)).toBe("Five");
    expect(NumberToWordsConverter.convert(9)).toBe("Nine");
  });

  test('converts teens', () => {
    expect(NumberToWordsConverter.convert(10)).toBe("Ten");
    expect(NumberToWordsConverter.convert(11)).toBe("Eleven");
    expect(NumberToWordsConverter.convert(15)).toBe("Fifteen");
    expect(NumberToWordsConverter.convert(19)).toBe("Nineteen");
  });

  test('converts tens', () => {
    expect(NumberToWordsConverter.convert(20)).toBe("Twenty");
    expect(NumberToWordsConverter.convert(25)).toBe("Twenty-Five");
    expect(NumberToWordsConverter.convert(30)).toBe("Thirty");
    expect(NumberToWordsConverter.convert(42)).toBe("Forty-Two");
    expect(NumberToWordsConverter.convert(67)).toBe("Sixty-Seven");
    expect(NumberToWordsConverter.convert(99)).toBe("Ninety-Nine");
  });

  test('converts hundreds', () => {
    expect(NumberToWordsConverter.convert(100)).toBe("One Hundred");
    expect(NumberToWordsConverter.convert(101)).toBe("One Hundred and One");
    expect(NumberToWordsConverter.convert(123)).toBe("One Hundred and Twenty-Three");
    expect(NumberToWordsConverter.convert(456)).toBe("Four Hundred and Fifty-Six");
    expect(NumberToWordsConverter.convert(999)).toBe("Nine Hundred and Ninety-Nine");
  });

  test('converts thousands', () => {
    expect(NumberToWordsConverter.convert(1000)).toBe("One Thousand");
    expect(NumberToWordsConverter.convert(1001)).toBe("One Thousand and One");
    expect(NumberToWordsConverter.convert(1234)).toBe("One Thousand, Two Hundred and Thirty-Four");
    expect(NumberToWordsConverter.convert(7890)).toBe("Seven Thousand, Eight Hundred and Ninety");
    expect(NumberToWordsConverter.convert(9999)).toBe("Nine Thousand, Nine Hundred and Ninety-Nine");
  });

  test('converts ten thousands', () => {
    expect(NumberToWordsConverter.convert(10000)).toBe("Ten Thousand");
    expect(NumberToWordsConverter.convert(12345)).toBe("Twelve Thousand, Three Hundred and Forty-Five");
    expect(NumberToWordsConverter.convert(50000)).toBe("Fifty Thousand");
    expect(NumberToWordsConverter.convert(98765)).toBe("Ninety-Eight Thousand, Seven Hundred and Sixty-Five");
  });

  test('converts hundred thousands', () => {
    expect(NumberToWordsConverter.convert(100000)).toBe("One Hundred Thousand");
    expect(NumberToWordsConverter.convert(123456)).toBe("One Hundred and Twenty-Three Thousand, Four Hundred and Fifty-Six");
    expect(NumberToWordsConverter.convert(999999)).toBe("Nine Hundred and Ninety-Nine Thousand, Nine Hundred and Ninety-Nine");
  });

  test('converts millions', () => {
    expect(NumberToWordsConverter.convert(1000000)).toBe("One Million");
    expect(NumberToWordsConverter.convert(1234567)).toBe("One Million, Two Hundred and Thirty-Four Thousand, Five Hundred and Sixty-Seven");
    expect(NumberToWordsConverter.convert(9999999)).toBe("Nine Million, Nine Hundred and Ninety-Nine Thousand, Nine Hundred and Ninety-Nine");
  });

  test('converts large numbers', () => {
    expect(NumberToWordsConverter.convert(123456789)).toBe("One Hundred and Twenty-Three Million, Four Hundred and Fifty-Six Thousand, Seven Hundred and Eighty-Nine");
  });

  test('handles negative numbers', () => {
    expect(NumberToWordsConverter.convert(-42)).toBe("Negative Forty-Two");
    expect(NumberToWordsConverter.convert(-123)).toBe("Negative One Hundred and Twenty-Three");
  });

  test('handles edge cases', () => {
    expect(NumberToWordsConverter.convert(1100)).toBe("One Thousand, One Hundred");
    expect(NumberToWordsConverter.convert(100100)).toBe("One Hundred Thousand, One Hundred");
    expect(NumberToWordsConverter.convert(100000000)).toBe("One Hundred Million");
  });
});