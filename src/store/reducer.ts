// src/store/reducer.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createReducer } from "@reduxjs/toolkit";
import { initialState } from "./initialState";
import * as Actions from "./action";

export const globalReducer = createReducer(
  initialState as Record<string, any>,
  (builder) => {
    builder
      .addCase(Actions.set, (state, action) => {
        const { key, data } = action.payload;
        if (state[key]) {
          state[key].data = data;
        }
      })
      .addCase(Actions.update, (state, action) => {
        const { key, data } = action.payload;
        if (state[key]) {
          state[key].data = {
            ...state[key].data,
            ...data,
          };
        }
      });

    builder.addDefaultCase((state) => {
      if (!state.productSearch) {
        state.productSearch = initialState.productSearch;
      }
    });
  },
);
