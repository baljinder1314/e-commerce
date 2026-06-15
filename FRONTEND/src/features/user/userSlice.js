import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
  },

  reducers: {
    addUser: (state, actions) => {
      state.user = actions.payload;
    },
    removeUser: (state, actions) => {
      state.user = null;
    },
  },
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer;
