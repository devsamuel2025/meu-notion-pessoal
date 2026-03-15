import React, { useEffect, useRef } from 'react';
import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import SimpleImage from '@editorjs/simple-image';
import Checklist from '@editorjs/checklist';
import Embed from '@editorjs/embed';
import Quote from '@editorjs/quote';

const DocumentEditor = ({ pageId, initialData, onSave }) => {
  const ejInstance = useRef();
  const editorRef = useRef(null);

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
            quote: Quote
          },
          onChange: async () => {
             const content = await editor.save();
             console.log('Saved data:', content);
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
