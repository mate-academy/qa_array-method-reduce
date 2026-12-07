'use strict';

const { reduce } = require('./reduce');

describe('reduce', () => {
  beforeAll(() => {
    Array.prototype.reduce2 = reduce; // eslint-disable-line
  });

  afterAll(() => {
    delete Array.prototype.reduce2;
  });

  it('should be declared', () => {
    expect(reduce).toBeInstanceOf(Function);
  });

  it('should return the initial value for an empty array', () => {
    const result = [].reduce2((acc, item) => acc + item, 10);

    expect(result).toBe(10);
  });

  it('should use the initial value as an accumulator', () => {
    const result = [1, 2, 3].reduce2((acc, item) => acc + item, 5);

    expect(result).toBe(11);
  });

  it('should use first element without an initial value', () => {
    const result = [1, 2, 3].reduce2((acc, item) => acc + item);

    expect(result).toBe(6);
  });

  it('should call the callback for each remaining element', () => {
    const callback = jest.fn((acc, item) => acc + item);

    [1, 2, 3].reduce2(callback, 0);

    expect(callback).toHaveBeenCalledTimes(3);
  });

  it('should pass the correct arguments to the callback', () => {
    const callback = jest.fn((acc, item) => acc + item);
    const array = [10, 20, 30];

    array.reduce2(callback, 0);

    expect(callback).toHaveBeenNthCalledWith(1, 0, 10, 0, array);
    expect(callback).toHaveBeenNthCalledWith(2, 10, 20, 1, array);
    expect(callback).toHaveBeenNthCalledWith(3, 30, 30, 2, array);
  });

  it('should pass the result of each callback call to the next one', () => {
    const callback = jest.fn((acc, item) => acc + item * 2);

    const result = [1, 2, 3].reduce2(callback, 0);

    expect(result).toBe(12);
    expect(callback).toHaveBeenNthCalledWith(1, 0, 1, 0, [1, 2, 3]);
    expect(callback).toHaveBeenNthCalledWith(2, 2, 2, 1, [1, 2, 3]);
    expect(callback).toHaveBeenNthCalledWith(3, 6, 3, 2, [1, 2, 3]);
  });
});
