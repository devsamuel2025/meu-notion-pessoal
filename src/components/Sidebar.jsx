import React from 'react';
import { Plus, FileText, Settings, Trash2 } from 'lucide-react';

const Sidebar = ({ pages, activePageId, onSelectPage, onAddPage, onDeletePage, onOpenSettings }) => {
  const renderPages = (parentId = null, level = 0) => {
    return pages
      .filter(page => page.parent_id === parentId)
      .map(page => (
        <div key={page.id} style={{ marginLeft: `${level * 12}px` }}>
          <div 
            className={`page-link ${activePageId === page.id ? 'active' : ''}`}
            onClick={() => onSelectPage(page.id)}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', group: 'true' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', flex: 1 }}>
              <FileText size={16} opacity={0.7} />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {page.title || 'Sem título'}
              </span>
            </div>
            
            <div className="page-actions" style={{ display: 'flex', gap: '2px' }}>
              <button 
                className="action-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddPage(page.id);
                }}
                title="Adicionar subpágina"
              >
                <Plus size={14} />
              </button>

              {pages.length > 1 && (
                <button 
                  className="action-btn delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeletePage(page.id);
                  }}
                  title="Excluir"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
          {renderPages(page.id, level + 1)}
        </div>
      ));
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="workspace-name">
          <div style={{ width: 20, height: 20, background: 'var(--accent-color)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 'bold' }}>S</div>
          <span>Meu Espaço Pessoal</span>
        </div>
      </div>

      <div className="sidebar-pages">
        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '8px', paddingLeft: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Páginas
        </div>
        
        {renderPages(null)}
        
        <button className="add-page-btn" onClick={() => onAddPage(null)}>
          <Plus size={16} />
          <span>Adicionar Página Raiz</span>
        </button>
      </div>
      
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '8px', flexDirection: 'column' }}>
        <div className="page-link" style={{ marginBottom: 0 }} onClick={onOpenSettings}>
          <Settings size={16} opacity={0.7} />
          <span>Configurações</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
