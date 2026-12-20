
const STORAGE_KEY = "mokondo_network_data";

export function saveNetworkData(data) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );

    return true;
  } catch (error) {
    console.error("Gagal menyimpan data jaringan:", error);
    return false;
  }
}

export function loadNetworkData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Gagal membaca data jaringan:", error);
    return null;
  }
}

export function clearNetworkData() {
  localStorage.removeItem(STORAGE_KEY);
}
