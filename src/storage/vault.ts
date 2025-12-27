import { db } from "./database";
import { encrypt } from "../crypto/encrypt";
import { decrypt } from "../crypto/decrypt";

export interface VaultItem {
  id?: number;
  title: string;
  username?: string;
  password: string;
  notes?: string;
  createdAt?: number;
}

/**
 * Adds a new vault item
 */
export function addVaultItem(
  item: VaultItem,
  encryptionKey: string
): void {
  const encryptedPassword = encrypt(item.password, encryptionKey);
  const encryptedNotes = item.notes
    ? encrypt(item.notes, encryptionKey)
    : null;

  db.runSync(
    `
    INSERT INTO vault_items (title, username, password, notes, created_at)
    VALUES (?, ?, ?, ?, ?);
    `,
    [
      item.title,
      item.username || "",
      encryptedPassword,
      encryptedNotes,
      Date.now(),
    ]
  );
}

/**
 * Fetches all vault items
 */
export function getAllVaultItems(
  encryptionKey: string
): VaultItem[] {
  const result = db.getAllSync<{
    id: number;
    title: string;
    username: string;
    password: string;
    notes: string | null;
    created_at: number;
  }>(`SELECT * FROM vault_items ORDER BY created_at DESC;`);

  return result.map((row) => ({
    id: row.id,
    title: row.title,
    username: row.username,
    password: decrypt(row.password, encryptionKey),
    notes: row.notes ? decrypt(row.notes, encryptionKey) : undefined,
    createdAt: row.created_at,
  }));
}

/**
 * Deletes a vault item
 */
export function deleteVaultItem(id: number): void {
  db.runSync(`DELETE FROM vault_items WHERE id = ?;`, [id]);
}
