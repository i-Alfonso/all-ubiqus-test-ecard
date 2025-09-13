import React from 'react';
import './index.css';
import App from './App/App';
import * as serviceWorker from './serviceWorker';
import { InMemoryCache, ApolloClient, createHttpLink } from '@apollo/client';
import {createRoot} from "react-dom/client";
import {setContext} from "@apollo/client/link/context"
import I18n from "./App/i18n/I18n";

const container = document.getElementById("root");
const root = createRoot(container);

const httpLink = createHttpLink({
  uri: process.env.REACT_APP_API_URL
})

const authLink = setContext((_, {headers})=>{
  let token = localStorage.getItem("ubiqusAccessToken");
  return{
    headers:{
      ...headers,
      authorization: token ? token : "",
    }
  }
})

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
  connectToDevTools: true
});

root.render(
    <I18n>
      <React.StrictMode>
        <App/>
      </React.StrictMode>
    </I18n>
);

serviceWorker.unregister();
