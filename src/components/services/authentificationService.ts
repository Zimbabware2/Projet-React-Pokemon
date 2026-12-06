export default class AuthentificationService {
  static isAuthenticated: boolean =
    localStorage.getItem('isAuthenticated') === 'true';

  static async login(username: string, password: string): Promise<boolean> {
    try {
      // Vérifie les utilisateurs existants sans faire POST /users (qui créerait un doublon)
      const response = await fetch(
        `http://localhost:3001/users?username=${encodeURIComponent(
          username
        )}&password=${encodeURIComponent(password)}`
      );

      if (!response.ok) {
        this.setAuth(false);
        return false;
      }

      const matchingUsers: Array<{ id: string | number; username: string }> =
        await response.json();

      const isValid = matchingUsers.length > 0;
      this.setAuth(isValid);
      return isValid;
    } catch (error) {
      console.error('Erreur lors de la connexion :', error);
      this.setAuth(false);
      return false;
    }
  }

  static logout(): void {
    this.setAuth(false);
  }

  private static setAuth(value: boolean): void {
    this.isAuthenticated = value;
    localStorage.setItem('isAuthenticated', String(value));
  }
}
