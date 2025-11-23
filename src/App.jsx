import "./App.css";
import Business from "./components/BusinessPortal/BusinessDashboard/Business";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
// NEW IMPORTS
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllEpicsStories from "./components/BusinessPortal/AllEpicsStories/AllEpicsStories";


const theme = createTheme({
  typography: {
    fontFamily: `'Poppins', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  },
});

function App() {

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Business />} />
            <Route path="/all-epics-stories" element={<AllEpicsStories />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}

export default App;
