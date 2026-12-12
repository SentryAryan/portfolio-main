import '@testing-library/jest-dom/vitest';

// jsdom does not implement scrolling; stub it so route-change effects stay quiet.
window.scrollTo = () => {};
