import { useState, useEffect, useRef } from 'react';
import { Activity } from 'iconsax-react';
import { Calendar, ArrowSquareOut, GitBranch, GitCommit } from 'phosphor-react';
import { Icon } from '@iconify/react';

interface WebsitePreviewProps {
  url: string;
  title: string;
  branch?: string;
  commit?: string;
  commitMessage?: string;
  createdAt?: string;
  author?: string;
  status?: 'ready' | 'building' | 'error';
}

export const WebsitePreview = ({
  url,
  title,
  branch = 'main',
  commit = 'abc123',
  commitMessage = 'Initial commit',
  createdAt = new Date().toLocaleDateString(),
  author = 'Developer',
  status = 'ready',
}: WebsitePreviewProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fetch screenshot from API
  useEffect(() => {
    const fetchScreenshot = async () => {
      try {
        setIsLoading(true);
        setError(false);

        // Utilisation de l'API Microlink pour générer un screenshot
        // L'API renvoie directement l'image PNG
        const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&embed=screenshot.url`;

        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // L'API renvoie directement l'image, pas du JSON
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        console.log('Image blob created:', blobUrl);
        setImageUrl(blobUrl);
        setIsLoading(false);
      } catch (err) {
        console.error('Error fetching screenshot:', err);
        setError(true);
        setIsLoading(false);
      }
    };

    fetchScreenshot();

    // Cleanup: revoke blob URL when component unmounts
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [url]);

  // Load image into canvas when imageUrl is ready and canvas is mounted
  useEffect(() => {
    if (!imageUrl || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();

    img.onload = () => {
      canvas.width = 1326;
      canvas.height = 825;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      console.log('Image loaded successfully to canvas');
    };

    img.onerror = (err) => {
      console.error('Error loading image to canvas:', err);
      setError(true);
    };

    img.src = imageUrl;
  }, [imageUrl]);

  const getStatusColor = () => {
    switch (status) {
      case 'ready':
        return '#00D9FF'; // cyan
      case 'building':
        return '#F5A623'; // orange
      case 'error':
        return '#FF0080'; // red
      default:
        return '#00D9FF';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'ready':
        return 'Ready';
      case 'building':
        return 'Building';
      case 'error':
        return 'Error';
      default:
        return 'Ready';
    }
  };

  return (
    <div className="website-preview-container">
      <div className="preview-wrapper">
        {/* Preview Image/Canvas */}
        <div className="preview-box">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${title}`}
            className="preview-link"
          >
            <div className="preview-skeleton">
              {isLoading && (
                <div className="loading-state">
                  <Icon icon="line-md:loading-twotone-loop" width={48} height={48} color="#666" />
                  <p>Chargement de l'aperçu...</p>
                </div>
              )}
              {error && (
                <div className="error-state">
                  <Icon icon="material-symbols:error-outline" width={48} height={48} color="#FF0080" />
                  <p>Impossible de charger l'aperçu</p>
                </div>
              )}
              {!isLoading && !error && (
                <canvas
                  ref={canvasRef}
                  className="preview-canvas"
                  aria-label={`Preview Screenshot of ${url}`}
                  style={{ width: '100%', height: '100%' }}
                />
              )}
            </div>
          </a>
        </div>

        {/* Info Section */}
        <div className="info-section">
          {/* Deployment */}
          <div className="info-row">
            <span className="info-label">Deployment</span>
            <a href={url} target="_blank" rel="noopener" className="info-link">
              {title}
            </a>
          </div>

          {/* Activity Badge */}
          <div className="activity-badge">
            <Activity size={16} color="#666" variant="Linear" />
            <span>Performance</span>
          </div>

          {/* Domains */}
          <div className="info-row">
            <span className="info-label">Domains</span>
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className="info-link domain-link"
            >
              <span className="domain-text">{new URL(url).hostname}</span>
              <ArrowSquareOut size={16} color="#666" weight="regular" />
            </a>
          </div>

          {/* Status */}
          <div className="info-row">
            <span className="info-label">Status</span>
            <div className="status-badge">
              <span
                className="status-dot"
                style={{ backgroundColor: getStatusColor() }}
              />
              <span className="status-text">{getStatusText()}</span>
            </div>
          </div>

          {/* Created */}
          <div className="info-row">
            <span className="info-label">Created</span>
            <div className="created-info">
              <Calendar size={16} color="#666" weight="regular" />
              <span>{createdAt} by {author}</span>
            </div>
          </div>

          {/* Source */}
          <div className="info-row">
            <span className="info-label">Source</span>
            <div className="source-info">
              <div className="source-item">
                <GitBranch size={16} color="#666" weight="regular" />
                <code>{branch}</code>
              </div>
              <div className="source-item">
                <GitCommit size={16} color="#666" weight="regular" />
                <code>{commit}</code>
                <span className="commit-message">{commitMessage}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
