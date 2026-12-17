export class ApiService {
  /**
   * Récupère des données JSON depuis une URL donnée
   * @param {string} url - Le chemin vers le fichier JSON ou l'API
   */
  async fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status} sur ${url}`);
    }
    return await response.json();
  }
}
