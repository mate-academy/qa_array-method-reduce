'use strict';

const { reduce } = require('./reduce');

describe('reduce', () => {
  beforeAll(() => {
    Array.prototype.reduce2 = reduce; // eslint-disable-line
  });

  afterAll(() => {
    delete Array.prototype.reduce2;
  });

  it('should reduce an array of numbers to a single value', () => {
    const numbers = [1, 2, 3, 4, 5];
    const sum = numbers.reduce2((acc, curr) => acc + curr, 0);
    expect(sum).toBe(15);
  });

  it('should reduce an array of strings to a single value', () => {
    const strings = ['Hello', ' ', 'World', '!'];
    const result = strings.reduce2((acc, curr) => acc + curr, '');
    expect(result).toBe('Hello World!');
  });

  it ('should calls the callback once for each element in the array', () => {
    const numbers = [1, 2, 3];
    const callback = jest.fn((acc, curr) => acc + curr);

    numbers.reduce2(callback, 0);
    expect(callback).toHaveBeenCalledTimes(numbers.length);
  });

  it('should use the first element of the array if initial value is missing', () => {
    const numbers = [1, 2, 3, 4];
    const accValues = [];
    const callback = (acc, curr) => {
      accValues.push(acc);
      return acc + curr;
    };

    numbers.reduce2(callback);
    expect(accValues[0]).toBe(1);
  });

  it('should throw an error if the callback is not a function', () => {
    const numbers = [1, 2, 3];
    expect(() => {
      numbers.reduce2(null, 0);
    }).toThrow(TypeError);
  });

  it('should pass accumulator, currentValue, index, and array to the callback', () => {
    const numbers = [1, 2, 3];
    const callback = jest.fn((acc, curr, index, array) => acc + curr);

    numbers.reduce2(callback, 0);
    expect(callback).toHaveBeenCalledWith(0, 1, 0, numbers);
    expect(callback).toHaveBeenNthCalledWith(2, 1, 2, 1, numbers);
  });
});
