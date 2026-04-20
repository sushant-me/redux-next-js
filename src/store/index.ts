import { configureStore } from "@reduxjs/toolkit";
import { globalReducer } from "./reducer";
import * as Action from "./action";
export const store = configureStore({
  reducer: globalReducer,
});
export const select = {
  productSearch: (state: ReturnType<typeof store.getState>) =>
    state.productSearch,
};

export { Action };
