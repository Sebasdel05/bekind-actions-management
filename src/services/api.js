const AUTH_BASE_URL = "https://dev.apinetbo.bekindnetwork.com";
const ACTIONS_BASE_URL = "https://dev.api.bekindnetwork.com";

export const api = {
  login: async (username, password) => {
    try {
      const response = await fetch(
        `${AUTH_BASE_URL}/api/Authentication/Login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      );

      if (!response.ok) {
        throw new Error("Credenciales inválidas");
      }

      const text = await response.text();

      // Intentar parsear como JSON
      try {
        return JSON.parse(text);
      } catch (e) {
        // Si la respuesta es solo el token (string), devolverlo como objeto
        return { token: text, accessToken: text };
      }
    } catch (error) {
      console.error("Error en login:", error);
      throw new Error("Error al iniciar sesión. Verifica tus credenciales.");
    }
  },

  getActions: async (token, pageNumber = 1, pageSize = 10) => {
    const response = await fetch(
      `${ACTIONS_BASE_URL}/api/v1/actions/admin-list?pageNumber=${pageNumber}&pageSize=${pageSize}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    if (!response.ok) throw new Error("Error al cargar acciones");
    return response.json();
  },

  createAction: async (token, actionData) => {
    const response = await fetch(
      `${ACTIONS_BASE_URL}/api/v1/actions/admin-add`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(actionData),
      }
    );
    if (!response.ok) throw new Error("Error al crear acción");
    return response.json();
  },
};
