import React, { useEffect, useRef } from 'react';
import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import SimpleImage from '@editorjs/simple-image';
import Checklist from '@editorjs/checklist';
import Embed from '@editorjs/embed';
import Quote from '@editorjs/quote';

const DocumentEditor = ({ pageId, initialData, onSave, onAddPage, onSelectPage, pages }) => {
  const ejInstance = useRef();
  const editorRef = useRef(null);

  // Ferramenta customizada para o bloco de Página
  class PageBlock {
    constructor({ data, api }) {
      this.data = data;
      this.api = api;
      this.wrapper = undefined;
    }

    static get toolbox() {
      return {
        title: 'Página',
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>'
      };
    }

    render() {
      this.wrapper = document.createElement('div');
      this.wrapper.classList.add('page-block-item');
      
      const targetPageId = this.data.pageId;
      const targetPage = pages.find(p => p.id === targetPageId);
      const title = targetPage ? targetPage.title : 'Nova Subpágina';

      this.wrapper.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px; padding: 8px; cursor: pointer; border-radius: 4px; border: 1px solid var(--border-color); background: var(--bg-primary); transition: background 0.2s;">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.6;"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
          <span style="font-weight: 500;">${title}</span>
        </div>
      `;

      this.wrapper.onclick = () => {
        if (targetPageId) {
          onSelectPage(targetPageId);
        } else {
          // Se for um novo bloco, cria a página
          onAddPage(pageId);
        }
      };

      return this.wrapper;
    }

    save() {
      return {
        pageId: this.data.pageId
      };
    }
  }

  useEffect(() => {
    if (!ejInstance.current) {
      const initEditor = async () => {
        const editor = new EditorJS({
          holder: "editorjs",
          placeholder: 'Digite "/" para comandos...',
          data: initialData || {},
          tools: {
            header: {
              class: Header,
              config: {
                placeholder: 'Insira um título',
                levels: [1, 2, 3, 4],
                defaultLevel: 2
              }
            },
            list: {
              class: List,
              inlineToolbar: true,
              config: {
                defaultStyle: 'unordered'
              }
            },
            checklist: {
              class: Checklist,
              inlineToolbar: true,
            },
            image: SimpleImage,
            embed: Embed,
            quote: Quote,
            page: {
              class: PageBlock,
              inlineToolbar: false,
            }
          },
          onChange: async () => {
             const content = await editor.save();
             if (onSave) onSave(content);
          },
        });
        
        await editor.isReady;
        ejInstance.current = editor;
      };

      initEditor();
    }

    return () => {
      if (ejInstance.current && typeof ejInstance.current.destroy === 'function') {
        ejInstance.current.destroy();
        ejInstance.current = null;
      }
    };
  }, []);

  // Update specific CSS to give the premium block-editor look matching index.css
  return (
    <div className="editor-wrapper glass-panel" style={{ padding: '0 2rem 4rem 2rem', minHeight: '60vh', borderTop: 'none', borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
      {/* Some custom overrides to make EditorJS inherit our dark mode */}
      <style dangerouslySetInnerHTML={{__html: `
        .ce-block--selected .ce-block__content { background: rgba(255,255,255,0.05); }
        .ce-toolbar__content { max-width: 100%; }
        .ce-block__content { max-width: 100%; }
        .ce-inline-toolbar { background: var(--bg-secondary); border: 1px solid var(--border-color); color: var(--text-main); }
        .ce-inline-toolbar__buttons { border-right: none; }
        .ce-inline-tool { color: var(--text-main); }
        .ce-inline-tool:hover { background-color: var(--bg-tertiary); }
        .cdx-setting-icon { color: var(--text-main); }
        .cdx-settings-button:hover { background-color: var(--bg-tertiary); }
        .ce-popover { background-color: var(--bg-secondary); border: 1px solid var(--border-color); color: var(--text-main); }
        .ce-popover-item:hover { background-color: var(--bg-tertiary); }
        .ce-popover-item__icon { background-color: transparent; border: 1px solid var(--border-color); }
        .cdx-search-field { background-color: var(--bg-primary); }
        
        .cdx-block { font-family: var(--font-sans); }
        h1.ce-header, h2.ce-header, h3.ce-header, h4.ce-header { font-weight: 700; color: #fff; }
        .ce-paragraph { font-size: 1.05rem; line-height: 1.7; color: var(--text-muted); }
      `}} />
      <div ref={editorRef} id="editorjs"></div>
    </div>
  );
};

export default DocumentEditor;
