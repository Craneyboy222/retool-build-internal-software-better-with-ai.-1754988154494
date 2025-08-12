import React, { ChangeEvent } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="file-upload-container">
      <input
        type="file"
        onChange={handleFileInput}
        aria-label="File Upload"
        className="file-input"
      />
    </div>
  );
};

export default FileUpload;