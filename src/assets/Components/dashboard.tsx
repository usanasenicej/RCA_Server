import React, { useState } from 'react';
import './dashboard.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt, faDownload, faSearch } from '@fortawesome/free-solid-svg-icons';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Year1');
  const [files, setFiles] = useState<{ [key: string]: File[] }>({
    Year1: [],
    Year2: [],
    Year3: [],
  });
  const [confirmDelete, setConfirmDelete] = useState<{ visible: boolean; index: number | null; year: string | null }>({
    visible: false,
    index: null,
    year: null,
  });
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setSearchTerm(''); 
  };
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      setFiles((prevFiles) => ({
        ...prevFiles,
        [activeTab]: [...prevFiles[activeTab], ...newFiles],
      }));
    }
  };
  const handleFileDelete = (index: number) => {
    if (confirmDelete.year) {
      setFiles((prevFiles) => ({
        ...prevFiles,
        [confirmDelete.year]: prevFiles[confirmDelete.year].filter((_, i) => i !== index),
      }));
      setConfirmDelete({ visible: false, index: null, year: null });
    }
  };

  const handleFileDownload = (file: File) => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const showDeleteConfirmation = (index: number) => {
    setConfirmDelete({ visible: true, index, year: activeTab });
  };

  const handleConfirmDelete = (confirm: boolean) => {
    if (confirm) {
      handleFileDelete(confirmDelete.index!);
    }
    setConfirmDelete({ visible: false, index: null, year: null });
  };

 
  const filteredFiles = files[activeTab].filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FontAwesomeIcon icon={faSearch} className="search-icon" />
      </div>

      <div className="sidebar">
        <div className="logo-section">

          <h2>Rca Server</h2>
        </div>
        <ul className="tabs">
          <li className={activeTab === 'Year1' ? 'active' : ''} onClick={() => handleTabClick('Year1')}>Year 1</li>
          <li className={activeTab === 'Year2' ? 'active' : ''} onClick={() => handleTabClick('Year2')}>Year 2</li>
          <li className={activeTab === 'Year3' ? 'active' : ''} onClick={() => handleTabClick('Year3')}>Year 3</li>
        </ul>
      </div>

      <div className="content">
        <div className="upload-section">
          <div className="file-list">
            <h2>View Uploaded Files</h2>
            {filteredFiles.length === 0 ? (
              <p>No files uploaded yet</p>
            ) : (
              filteredFiles.map((file, index) => (
                <div className="file" key={index}>
                  <span>{file.name}</span>
                  <button className="icon-btn download-btn" onClick={() => handleFileDownload(file)}>
                    <FontAwesomeIcon icon={faDownload} />
                  </button>
                  <button className="icon-btn delete-btn" onClick={() => showDeleteConfirmation(index)}>
                    <FontAwesomeIcon icon={faTrashAlt} />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="upload-box">
            {files[activeTab].length === 0 && <span>Upload something here...</span>}
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              id="file-upload"
              style={{ display: 'none' }}
            />
            <label htmlFor="file-upload" className="upload-btn">
              UPLOAD
            </label>
          </div>
        </div>
      </div>

      {confirmDelete.visible && (
        <div className="confirmation-modal">
          <p>Do you want to delete this item?</p>
          <button onClick={() => handleConfirmDelete(true)}>Yes</button>
          <button onClick={() => handleConfirmDelete(false)}>No</button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
