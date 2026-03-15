import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DocumentEditor from './components/DocumentEditor';
import SettingsModal from './components/SettingsModal';
import { supabase } from './lib/supabase';
import './index.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [pages, setPages] = useState([]);
  const [activePageId, setActivePageId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar páginas do Supabase ao iniciar
  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('pages')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Erro ao buscar páginas:', error);
    } else if (data && data.length > 0) {
      setPages(data);
      setActivePageId(data[0].id);
    } else {
      // Criar a primeira página se não houver nenhuma
      const firstPage = { title: 'Página Inicial', content: {} };
      const { data: newPages } = await supabase.from('pages').insert([firstPage]).select();
      if (newPages) {
        setPages(newPages);
        setActivePageId(newPages[0].id);
      }
    }
    setIsLoading(false);
  };

  const addPage = async (parentId = null) => {
    const newPage = { 
      title: 'Nova Página', 
      content: {}, 
      parent_id: parentId 
    };
    
    const { data, error } = await supabase.from('pages').insert([newPage]).select();
    
    if (data) {
      setPages([...pages, data[0]]);
      setActivePageId(data[0].id);
    }
  };

  const updatePageTitle = async (id, newTitle) => {
    // Update local state for immediate feedback
    setPages(pages.map(p => p.id === id ? { ...p, title: newTitle } : p));
    
    // Save to Supabase
    await supabase.from('pages').update({ title: newTitle }).eq('id', id);
  };

  const updatePageContent = async (id, newContent) => {
    await supabase.from('pages').update({ content: newContent }).eq('id', id);
  };

  const deletePage = async (id) => {
    if (pages.length <= 1) return;
    
    const { error } = await supabase.from('pages').delete().eq('id', id);
    if (!error) {
      const newPages = pages.filter(p => p.id !== id);
      setPages(newPages);
      if (activePageId === id) {
        setActivePageId(newPages[0].id);
      }
    }
  };

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  if (isLoading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)' }}>
        Carregando seu espaço...
      </div>
    );
  }

  const activePage = pages.find(p => p.id === activePageId) || pages[0];

  return (
    <div className="app-container">
      <Sidebar 
        pages={pages} 
        activePageId={activePageId} 
        onSelectPage={setActivePageId}
        onAddPage={addPage}
        onDeletePage={deletePage}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
      
      <main className="main-content">
        <div className="topbar">
        </div>
        
        <div className="document-container">
          <div className="doc-header">
            <input 
              type="text" 
              className="doc-title-input" 
              placeholder="Sem título"
              value={activePage?.title || ''}
              onChange={(e) => updatePageTitle(activePage.id, e.target.value)}
            />
          </div>
          
          {activePage && (
            <DocumentEditor 
              key={activePage.id} 
              pageId={activePage.id} 
              initialData={activePage.content}
              onSave={(content) => updatePageContent(activePage.id, content)}
              onAddPage={addPage}
              onSelectPage={setActivePageId}
              pages={pages}
            />
          )}
        </div>
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        onThemeChange={toggleTheme}
      />
    </div>
  );
}

export default App;
