let current = 100;

const zIndexManager = {
  next: () => ++current,
  current: () => current,
  reset: () => { current = 100; },
};

export default zIndexManager;