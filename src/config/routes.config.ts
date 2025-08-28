export const ROUTES = {
  root: "/",
  auth: {
    login: "/login",
    register: "/register",
    confirmEmail: (userId: string) =>
      `/confirm-email?email=${encodeURIComponent(userId)}`,
  },
  home: "/home",
} as const;
