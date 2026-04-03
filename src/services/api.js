/**
 * Mock API services for Auth Phase
 * This stubs the REST API requests for Phase 2 before backend is fully active.
 */

const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const authAPI = {
  login: async (email, password) => {
    await delay(1000); // simulate network latency
    if (email && password) {
      return {
        token: 'fake-jwt-token-email-login',
        user: { id: '1', name: email.split('@')[0], email, level: 1, xp: 100 }
      };
    }
    throw new Error('Invalid credentials');
  },

  register: async (name, email, password) => {
    await delay(1200);
    if (name && email && password) {
      return {
        token: 'fake-jwt-token-email-signup',
        user: { id: '2', name, email, level: 1, xp: 0 }
      };
    }
    throw new Error('Invalid input');
  },

  googleAuth: async (idToken) => {
    await delay(800);
    if (idToken) {
      return {
        token: 'fake-jwt-token-google-oauth',
        user: { id: '3', name: 'Google User', email: 'google@user.com', level: 1, xp: 50 }
      };
    }
    throw new Error('Invalid Google Token');
  }
};
