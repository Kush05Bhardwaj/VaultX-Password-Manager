// Web implementation using localStorage
let vaultItems: any[] = [];

export const db = {
  getAllSync: () => vaultItems,
  runSync: (query: string, params: any[]) => {
    if (query.includes('INSERT')) {
      const item = {
        id: Date.now(),
        title: params[0],
        username: params[1],
        password: params[2],
        notes: params[3],
        created_at: params[4],
      };
      vaultItems.push(item);
      localStorage.setItem('vaultItems', JSON.stringify(vaultItems));
    } else if (query.includes('DELETE')) {
      vaultItems = vaultItems.filter((item) => item.id !== params[0]);
      localStorage.setItem('vaultItems', JSON.stringify(vaultItems));
    }
  },
  execSync: () => {
    // Initialize from localStorage
    const stored = localStorage.getItem('vaultItems');
    if (stored) {
      vaultItems = JSON.parse(stored);
    }
  },
};

/**
 * Initializes the database and creates tables
 */
export function initDatabase(): void {
  db.execSync();
}
