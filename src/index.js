import React from 'react';
import { createRoot } from "react-dom/client";
import App from './App';

const container = document.getElementById("root");
const root = createRoot(container); // createRoot(container!) in TS
root.render(<App />);
