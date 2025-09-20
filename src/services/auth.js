export const authService = {
  isAuthenticated: false,

  login(cb) {
    this.isAuthenticated = true;
    setTimeout(cb, 300); // simulate async
  },

  logout(cb) {
    this.isAuthenticated = false;
    setTimeout(cb, 300);
  },
};
