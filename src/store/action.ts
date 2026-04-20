import { createAction } from "@reduxjs/toolkit";
export const set = createAction<{ key: string; data: unknown }>("global/set");
export const update = createAction<{ key: string; data: unknown }>(
  "global/update",
);
