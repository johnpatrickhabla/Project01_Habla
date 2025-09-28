import { configureStore } from "@reduxjs/toolkit";
import venueReducer from "./venueSelection";
import avReducer from "./avSlice";
import mealsReducer from "./mealsSlice";

const rootReducer = {
  venue: venueReducer,
  av: avReducer,
  meals: mealsReducer,
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;
