import axios from "axios";

class AuthService {
  async login(form: { email: string; password: string }) {
    try {
      const { data } = await axios.post("http://localhost:8080/auth/login", {
        email: form.email,
        password: form.password,
      });
      console.log({ data });
      return true;
    } catch (err) {
      console.log({ err });
      return false;
    }
  }

  async register(form: { email: string; password: string }) {
    try {
      const { data } = await axios.post("http://localhost:8080/auth/register", {
        email: form.email,
        password: form.password,
      });
      console.log({ data });
      return true;
    } catch (err) {
      console.log({ err });
      return false;
    }
  }
}

export const authService = new AuthService();
