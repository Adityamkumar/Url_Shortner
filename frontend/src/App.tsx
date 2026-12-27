import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      
      <Toaster 
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fffefa',
            color: '#29433f',
            border: '1px solid #e4e3dc',
            borderRadius: '12px',
            fontSize: '14px',
            padding: '12px 16px',
            boxShadow: '0 10px 28px rgba(41, 67, 63, 0.10)',
          },
          success: {
            iconTheme: {
              primary: '#007b70',
              secondary: '#fffefa',
            },
          },
          error: {
            iconTheme: {
              primary: '#a23a35',
              secondary: '#fffefa',
            },
          },
        }}
      />
    </>
  );
}

export default App;
