// import { configureStore } from '@reduxjs/toolkit';
// import authReducer from './slices/authSlice';
// import workspaceReducer from './slices/workspaceSlice';
// import documentReducer from './slices/documentSlice';
// import versionReducer from './slices/versionSlice';
// import reviewReducer from './slices/reviewSlice';
// import auditReducer from './slices/auditSlice';

// const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     workspaces: workspaceReducer,
//     documents: documentReducer,
//     versions: versionReducer,
//     reviews: reviewReducer,
//     audit: auditReducer
//   }
// });

// export default store;

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import workspaceReducer from './slices/workspaceSlice';
import documentReducer from './slices/documentSlice';
import versionReducer from './slices/versionSlice';
import reviewReducer from './slices/reviewSlice';
import auditReducer from './slices/auditSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    workspaces: workspaceReducer,
    documents: documentReducer,
    versions: versionReducer,
    reviews: reviewReducer,
    audit: auditReducer
  }
});

export default store;