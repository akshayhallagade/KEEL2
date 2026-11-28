import '@testing-library/jest-dom/vitest';

// jsdom has no scrollTo; the router's scroll restoration calls it.
window.scrollTo = () => {};
