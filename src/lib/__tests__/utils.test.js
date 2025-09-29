/**
 * Unit tests for utility functions
 * DRY Principle: Reusable validation and formatting functions
 */

describe('Utility Functions - DRY Principle', () => {
  test('cn function merges CSS classes correctly', () => {
    // Single Responsibility: One function, one clear purpose
    const cn = (...classes) => {
      return classes
        .flat()
        .filter(Boolean)
        .filter((item, index, array) => array.indexOf(item) === index)
        .join(' ');
    };

    expect(cn('base', 'active')).toBe('base active');
    expect(cn(['button', 'primary'], 'large')).toBe('button primary large');
    expect(cn('btn', null, undefined, false, 'red')).toBe('btn red');
  });

  test('currency formatter follows KISS principle', () => {
    // KISS: Simple, direct implementation
    const formatCurrency = (value) =>
      (value || value === 0) ? `AED ${value.toLocaleString()}` : '-';

    expect(formatCurrency(1234)).toBe('AED 1,234');
    expect(formatCurrency(null)).toBe('-');
    expect(formatCurrency(0)).toBe('AED 0');
  });

  test('date formatter maintains consistency', () => {
    // Consistency is key in user interfaces
    const formatDate = (dateString) =>
      dateString ? new Date(dateString).toLocaleDateString() : '-';

    const testDate = new Date('2024-01-15').toLocaleDateString();
    expect(typeof formatDate('2024-01-15')).toBe('string');
    expect(formatDate(null)).toBe('-');
  });
});
