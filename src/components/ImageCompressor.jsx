import { useState, useEffect, useRef } from 'react';
import './copimg.css';

const ImageCompressor = ({ originalImage, originalFile, onReset }) => {
  const [quality, setQuality] = useState(80);
  const [compressedImage, setCompressedImage] = useState(null);
  const [compressedSize, setCompressedSize] = useState(0);
  const [originalSize, setOriginalSize] = useState(0);
  const [isCompressing, setIsCompressing] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    setOriginalSize(originalFile.size);
  }, [originalFile]);

  useEffect(() => {
    compressImage();
  }, [quality, originalImage]);

  const compressImage = async () => {
    setIsCompressing(true);
    
    const img = new Image();
    img.src = originalImage;
    
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      // Set canvas dimensions
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw image on canvas
      ctx.drawImage(img, 0, 0, img.width, img.height);
      
      // Convert to blob with compression
      canvas.toBlob(
        (blob) => {
          setCompressedSize(blob.size);
          const url = URL.createObjectURL(blob);
          setCompressedImage(url);
          setIsCompressing(false);
        },
        'image/jpeg',
        quality / 100
      );
    };
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = compressedImage;
    link.download = `compressed-${originalFile.name.split('.')[0]}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const compressionPercentage = ((1 - compressedSize / originalSize) * 100).toFixed(1);

  return (
    <div className="compressor-container">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      
      <div className="compressor-card">
        <div className="card-header">
          <h2>Image Compression</h2>
          <button onClick={onReset} className="reset-button">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="images-comparison">
          <div className="image-preview">
            <h3>Original</h3>
            <div className="preview-wrapper">
              <img src={originalImage} alt="Original" />
            </div>
            <div className="image-info">
              <span className="size-badge">{formatBytes(originalSize)}</span>
            </div>
          </div>

          <div className="comparison-arrow">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M15 20H25M25 20L20 15M25 20L20 25" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className="image-preview">
            <h3>Compressed</h3>
            <div className="preview-wrapper">
              {isCompressing ? (
                <div className="loading-spinner">
                  <div className="spinner"></div>
                </div>
              ) : (
                compressedImage && <img src={compressedImage} alt="Compressed" />
              )}
            </div>
            <div className="image-info">
              <span className="size-badge compressed">{formatBytes(compressedSize)}</span>
              {compressionPercentage > 0 && (
                <span className="savings-badge">-{compressionPercentage}%</span>
              )}
            </div>
          </div>
        </div>

        <div className="controls">
          <div className="quality-control">
            <label>
              <span>Quality</span>
              <span className="quality-value">{quality}%</span>
            </label>
            <input
              type="range"
              min="10"
              max="100"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="quality-slider"
            />
            <div className="quality-labels">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Original Size</span>
              <span className="stat-value">{formatBytes(originalSize)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Compressed Size</span>
              <span className="stat-value">{formatBytes(compressedSize)}</span>
            </div>
            <div className="stat-item highlight">
              <span className="stat-label">You Saved</span>
              <span className="stat-value">{formatBytes(originalSize - compressedSize)}</span>
            </div>
          </div>

          <div className="action-buttons">
            <button onClick={downloadImage} className="download-button" disabled={isCompressing}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 3V13M10 13L6 9M10 13L14 9M3 17H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Download Compressed Image
            </button>
            <button onClick={onReset} className="new-image-button">
              Upload New Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCompressor;