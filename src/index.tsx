import React from 'react';
import { createRoot } from 'react-dom/client';
import { createStore, applyMiddleware, compose, Action } from 'redux'
import { Provider } from 'react-redux';
import { ThunkMiddleware } from 'redux-thunk';
import { thunk } from "redux-thunk";
import { App } from './components/App';
import { reducers, StoreState } from './reducers';

// @ts-ignore
// const store = createStore(
//   reducers,
//   compose(applyMiddleware(thunk))
// );

const store = createStore(
  reducers,
  compose(
    applyMiddleware(
      thunk as unknown as ThunkMiddleware<StoreState, Action>
    )
  )
);



const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

root.render(
  <Provider store={store}>
    <App />
  </Provider>


);





