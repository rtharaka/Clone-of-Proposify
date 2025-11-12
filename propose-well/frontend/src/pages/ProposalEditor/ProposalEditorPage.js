import React, { useState, useEffect } from 'react';
import { EditorState } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import { convertToHTML } from 'draft-convert';
import DOMPurify from 'dompurify';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import Header from '../../components/Header/Header';
import ProposalSettings from './components/ProposalSettings';

const ProposalEditorPage = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());
  const [convertedContent, setConvertedContent] = useState(null);

  useEffect(() => {
    let html = convertToHTML(editorState.getCurrentContent());
    setConvertedContent(html);
  }, [editorState]);

  const createMarkup = (html) => {
    return {
      __html: DOMPurify.sanitize(html),
    };
  };

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1">
        <div className="w-80 border-r">
          <ProposalSettings />
        </div>
        <div className="flex-1 p-10">
          <h1 className="text-3xl font-bold">Strategic Marketing Plan for Tech Startup</h1>
          <p className="text-gray-500">Editing Section 1: Introduction</p>
          <div className="mt-6 border rounded-lg">
            <Editor
              editorState={editorState}
              onEditorStateChange={setEditorState}
              wrapperClassName="wrapper-class"
              editorClassName="editor-class"
              toolbarClassName="toolbar-class"
            />
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-bold">Preview</h3>
            <div
              className="preview p-4 border rounded-lg mt-2"
              dangerouslySetInnerHTML={createMarkup(convertedContent)}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalEditorPage;
