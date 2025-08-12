import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import 'draft-js/dist/Draft.css';

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const saveContent = () => {
    const content = convertToRaw(editorState.getCurrentContent());
    console.log('Saving content:', content);
    // Implement save logic
  };

  return (
    <div className="rich-text-editor">
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        placeholder="Start typing..."
        ariaLabel="Rich text editor"
      />
      <button onClick={saveContent} className="btn-save">Save</button>
    </div>
  );
};

export default RichTextEditor;
