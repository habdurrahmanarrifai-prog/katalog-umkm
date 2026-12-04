
import { merchants } from './data/merchants';
import MerchantList from './components/MerchantList';

function App() {
  return (
    <main className="app-container">
      <header className="page-header">
        <h1>Direktori Mitra UMKM</h1>
        <p>
          Temukan berbagai mitra UMKM terbaik
          di sekitar Anda.
        </p>
      </header>

      <MerchantList merchants={merchants} />
    </main>
  );
}

export default App;



