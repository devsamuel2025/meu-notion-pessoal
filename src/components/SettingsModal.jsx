import React from 'react';
import { X, Moon, Sun, Monitor } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose, theme, onThemeChange }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Configurações</h2>
          <button 
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-content">
          <div className="settings-group">
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Aparência</h3>
            
            <div className="settings-row">
              <div>
                <p style={{ fontWeight: 500 }}>Tema</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Escolha como o seu Notion deve parecer.</p>
              </div>

              <div className="theme-toggle">
                <button 
                  className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => onThemeChange('light')}
                >
                  <Sun size={14} />
                  Claro
                </button>
                <button 
                  className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => onThemeChange('dark')}
                >
                  <Moon size={14} />
                  Escuro
                </button>
              </div>
            </div>
          </div>

          <div className="settings-group" style={{ opacity: 0.5, pointerEvents: 'none' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Minha Conta</h3>
            <p style={{ fontSize: '0.875rem', marginTop: '8px' }}>Sincronização com nuvem (Em breve...)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
