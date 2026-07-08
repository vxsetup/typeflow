export const javascriptSnippets = [
    `const fetchUser = async (id) => {
  const response = await fetch(\`/api/users/\${id}\`);
  return response.json();
};`,
    `function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}`,
    `const users = [1, 2, 3].map(id => ({
  id,
  name: \`User \${id}\`,
  active: true
}));`,
    `class EventEmitter {
  constructor() {
    this.listeners = {};
  }

  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }
}`,
    `const [state, setState] = useState(() => {
  return JSON.parse(localStorage.getItem('data')) || initialState;
});`,
    `export const middleware = (store) => (next) => (action) => {
  console.log('dispatching', action);
  const result = next(action);
  console.log('next state', store.getState());
  return result;
};`
];
