import { useState } from 'react';
import './App.css';
import ImageUploader from './components/ImageUploader';
import ImageCompressor from './components/ImageCompressor';

function App() {
  const [originalImage, setOriginalImage] = useState(null);
  const [originalFile, setOriginalFile] = useState(null);

  const handleImageUpload = (file) => {
    setOriginalFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setOriginalImage(null);
    setOriginalFile(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="logo-container">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="8" fill="white" fillOpacity="0.1"/>
            <path d="M20 10L28 15V25L20 30L12 25V15L20 10Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 20L28 15M20 20L12 15M20 20V30" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h1>Compresso</h1>
        </div>
        <p className="tagline">Compress images without losing quality</p>
      </header>

      <main className="app-main">
        {!originalImage ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : (
          <ImageCompressor
            originalImage={originalImage}
            originalFile={originalFile}
            onReset={handleReset}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2024 Compresso. Free online image compression tool.</p>
      </footer>
    </div>
  );
}

export default App;