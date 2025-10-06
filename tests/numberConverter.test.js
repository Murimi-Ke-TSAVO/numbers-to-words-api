const NumberToWordsConverter = require('../src/numberConverter');

describe('Number to Words Converter', () => {
  test('converts zero', () => {
    expect(NumberToWordsConverter.convert(0)).toBe("Zero");
  });

  test('converts single digits', () => {
    expect(NumberToWordsConverter.convert(5)).toBe("Five");
    expect(NumberToWordsConverter.convert(9)).toBe("Nine");
  });

  test('converts teens', () => {
    expect(NumberToWordsConverter.convert(11)).toBe("Eleven");
    expect(NumberToWordsConverter.convert(15)).toBe("Fifteen");
  });

  test('converts tens', () => {
    expect(NumberToWordsConverter.convert(20)).toBe("Twenty");
    expect(NumberToWordsConverter.convert(45)).toBe("Forty-Five");
  });

  test('converts hundreds', () => {
    expect(NumberToWordsConverter.convert(100)).toBe("One Hundred");
    expect(NumberToWordsConverter.convert(123)).toBe("One Hundred and Twenty-Three");
  });

  test('converts thousands', () => {
    expect(NumberToWordsConverter.convert(1000)).toBe("One Thousand");
    expect(NumberToWordsConverter.convert(4567)).toBe("Four Thousand, Five Hundred and Sixty-Seven");
  });

  test('converts millions', () => {
    expect(NumberToWordsConverter.convert(1000000)).toBe("One Million");
    expect(NumberToWordsConverter.convert(1234567)).toBe("One Million, Two Hundred and Thirty-Four Thousand, Five Hundred and Sixty-Seven");
  });
});