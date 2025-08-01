import formatCurrency from '../../scripts/utils/money-format.js';

// now we are going to create suite with the help of function present in jasmine framework.
describe('Test Suite: format currency', () => {
  it('converting cents into dollars', () => {
    expect(formatCurrency(2095)).toEqual('20.95');
  });
  it('converting zero cents into dollars', () => {
    expect(formatCurrency(0)).toEqual('0.00');
  });
  it('converting 0.5 cents into dollars', () => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
  it('converting less than 0.5 cents into dollars', () => {
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });
  it('converting greater than 0.5 cents into dollars', () => {
    expect(formatCurrency(2000.6)).toEqual('20.01');
  });
  it('checking for negative numbers', () => {
    expect(formatCurrency(-2000.6)).toEqual('-20.01');
  });
} );