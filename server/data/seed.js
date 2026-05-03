// In interviews, call out that this is deliberately in-memory.
// Production apps would move this boundary behind a repository that talks to SQL,
// MongoDB, Redis, or another persistence layer.
export const db = {
  users: [
    { id: 'u-1', name: 'Ada Lovelace', email: 'ada@example.com', role: 'admin' },
    { id: 'u-2', name: 'Grace Hopper', email: 'grace@example.com', role: 'engineer' },
    { id: 'u-3', name: 'Linus Torvalds', email: 'linus@example.com', role: 'engineer' }
  ],
  products: [
    {
      id: 'p-1',
      name: 'React Architecture Handbook',
      category: 'books',
      price: 42,
      rating: 4.8,
      inventory: 12,
      tags: ['react', 'patterns', 'frontend']
    },
    {
      id: 'p-2',
      name: 'Redux Debugging Course',
      category: 'courses',
      price: 99,
      rating: 4.7,
      inventory: 7,
      tags: ['redux', 'state', 'tooling']
    },
    {
      id: 'p-3',
      name: 'Node API Design Workshop',
      category: 'courses',
      price: 129,
      rating: 4.9,
      inventory: 5,
      tags: ['node', 'api', 'backend']
    },
    {
      id: 'p-4',
      name: 'Component Testing Cheatsheet',
      category: 'books',
      price: 19,
      rating: 4.5,
      inventory: 30,
      tags: ['testing', 'react', 'quality']
    }
  ],
  carts: new Map()
};
