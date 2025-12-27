/**
 * Web polyfill for expo-clipboard
 */

export async function setStringAsync(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    console.error("Failed to copy:", err);
  }
}

export async function getStringAsync(): Promise<string> {
  try {
    return await navigator.clipboard.readText();
  } catch (err) {
    console.error("Failed to read clipboard:", err);
    return "";
  }
}

const Clipboard = {
  setStringAsync,
  getStringAsync,
};

export default Clipboard;
