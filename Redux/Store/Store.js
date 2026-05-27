// Redux/Store/Store.js

import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { combineReducers } from "redux";

// Import backend section slices
import headerReducer from "../Features/headerSlice";
import heroReducer from "../Features/heroSlice";
import featureCardReducer from "../Features/featureCardSlice";
import gridCardReducer from "../Features/gridCardSlice";
import testimonialReducer from "../Features/testimonialSlice";
import ctaReducer from "../Features/ctaSlice";
import faqReducer from "../Features/faqSlice";
import footerReducer from "../Features/footerSlice";
import uploadReducer from "../Features/uploadSlice";

// Persist configuration
const persistConfig = {
  key: "root",
  storage,
  whitelist: [
    "header",
    "hero",
    "featureCard",
    "gridCard",
    "testimonial",
    "cta",
    "faq",
    "footer",
  ],
};

// Combine active reducers
const rootReducer = combineReducers({
  header: headerReducer,
  hero: heroReducer,
  featureCard: featureCardReducer,
  gridCard: gridCardReducer,
  testimonial: testimonialReducer,
  cta: ctaReducer,
  faq: faqReducer,
  footer: footerReducer,
  upload: uploadReducer,
});

// Apply persist reducer to the root reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create the store
const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
        ignoredPaths: [],
        warnAfter: 128,
      },
      immutableCheck: false,
    }),
});

// Create the persistor for persisting the store
const persistor = persistStore(store);

export { store, persistor };
export default store;
