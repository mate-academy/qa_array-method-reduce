'use strict';

const { reduce } = require('./reduce');

describe('reduce', () => {
  beforeAll(() => {
    Array.prototype.reduce2 = reduce; // eslint-disable-line
  });

  afterAll(() => {
    delete Array.prototype.reduce2;
  });

  it('should return the initial value for an empty array', () => {
    const fn = jest.fn();

    const result = [].reduce2(fn, 10);

    expect(result).toBe(10);
    expect(fn).not.toHaveBeenCalled();
  });

  it('should return the only element when no initial value is provided', () => {
    const fn = jest.fn();

    const result = [5].reduce2(fn);

    expect(result).toBe(5);
    expect(fn).not.toHaveBeenCalled();
  });

  it('should use the first element as the initial accumulator', () => {
    const fn = jest.fn();

    [1, 2, 3].reduce2(fn);

    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenNthCalledWith(1, 1, 2, 1, [1, 2, 3]);
    expect(fn).toHaveBeenNthCalledWith(2, undefined, 3, 2, [1, 2, 3]);
  });

  it('should call the callback for a single element', () => {
    const fn = jest.fn((prev, current) => prev + current);

    const result = [5].reduce2(fn, 10);

    expect(fn).toHaveBeenCalledTimes(1);
    expect(result).toBe(15);
  });

  it('should call the callback for each element with an initial value', () => {
    const fn = jest.fn();

    [1, 2, 3, 4, 5].reduce2(fn, 1);

    expect(fn).toHaveBeenCalledTimes(5);
  });

  it('should return the accumulated result without an initial value', () => {
    const fn = (prev, current) => prev + current;

    const result = [1, 2, 3].reduce2(fn);

    expect(result).toBe(6);
  });

  it('should return the accumulated result with an initial value', () => {
    const fn = (prev, current) => prev + current;

    const result = [1, 2, 3].reduce2(fn, 2);

    expect(result).toBe(8);
  });
});
