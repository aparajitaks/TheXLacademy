import { BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import ScrollToTop from './components/ScrollToTop';
import { ModalProvider } from './components/ModalContext';
import AppRoutes from './routes/routes';

export default function App() {
  return (
    <BrowserRouter>
      <ModalProvider>
        <ScrollToTop />
        <div id="site-header">
          <Header />
        </div>

        <AppRoutes />

        <div id="site-footer">
          <Footer />
        </div>

        <FloatingActions />
      </ModalProvider>
    </BrowserRouter>
  );
}
