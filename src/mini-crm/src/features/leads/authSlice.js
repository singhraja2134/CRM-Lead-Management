export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials) => {
    const res = await api.post("/auth", credentials);
    localStorage.setItem("token", res.data.token);
    return res.data;
  }
);