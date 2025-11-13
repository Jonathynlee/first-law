import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import RootApp from './_app';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#b2ff59' },
    secondary: { main: '#00e5ff' }
  }
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <RootApp />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);

