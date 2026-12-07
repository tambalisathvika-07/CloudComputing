import React, { useState, useEffect } from 'react';
import './ds-lab.css';
import Navbar from './components/Navbar';
import ExperimentList from './components/ExperimentList';
import ExperimentDetails from './components/ExperimentDetails';
import SubExperimentDetails from './components/SubExperimentDetails';
import ModulesView from './components/ModulesView';
import ToolsView from './components/ToolsView';
import CodeEditorPage from './components/CodeEditorPage';

import EditStudentModal from './components/EditStudentModal';
import AddExperimentModal from './components/AddExperimentModal';
import EditExperimentModal from './components/EditExperimentModal';
import SubExperimentModal from './components/SubExperimentModal';
import ConfirmDialog from './components/ConfirmDialog';

import { defaultStudent, defaultExperiments } from './data/defaultData';
import { loadStorage, saveStorage } from './utils/storage';

const APP_VERSION = 'v18.0-all-youtube-videos-verified';

export default function DataScienceLabApp({ initialTab = 'experiments' }) {
  useEffect(() => {
    const storedVersion = localStorage.getItem('ds_lab_version');
    if (storedVersion !== APP_VERSION) {
      localStorage.setItem('ds_lab_version', APP_VERSION);
      saveStorage('ds_lab_experiments', defaultExperiments);
      setExperiments(defaultExperiments);
      const currentStudent = loadStorage('ds_lab_student', defaultStudent);
      const updatedStudent = {
        ...defaultStudent,
        ...currentStudent,
        linkedinUrl: currentStudent.linkedinUrl || defaultStudent.linkedinUrl,
        portfolioUrl: currentStudent.portfolioUrl || defaultStudent.portfolioUrl,
        leetcodeUrl: currentStudent.leetcodeUrl || defaultStudent.leetcodeUrl,
        resumeUrl: currentStudent.resumeUrl || defaultStudent.resumeUrl
      };
      saveStorage('ds_lab_student', updatedStudent);
      setStudent(updatedStudent);
    }
  }, []);

  const [student, setStudent] = useState(() => {
    const current = loadStorage('ds_lab_student', defaultStudent);
    return {
      ...defaultStudent,
      ...current,
      linkedinUrl: current?.linkedinUrl || defaultStudent.linkedinUrl,
      portfolioUrl: current?.portfolioUrl || defaultStudent.portfolioUrl,
      leetcodeUrl: current?.leetcodeUrl || defaultStudent.leetcodeUrl,
      resumeUrl: current?.resumeUrl || defaultStudent.resumeUrl
    };
  });

  const [experiments, setExperiments] = useState(() => {
    const storedVersion = localStorage.getItem('ds_lab_version');
    if (storedVersion !== APP_VERSION) {
      saveStorage('ds_lab_experiments', defaultExperiments);
      localStorage.setItem('ds_lab_version', APP_VERSION);
      return defaultExperiments;
    }
    const saved = loadStorage('ds_lab_experiments', null);
    if (saved && Array.isArray(saved) && saved.length >= 6) {
      return defaultExperiments.map((defExp) => {
        const found = saved.find((s) => s.id === defExp.id || s.number === defExp.number);
        if (!found) return defExp;
        return {
          ...found,
          youtubeUrl: defExp.youtubeUrl || found.youtubeUrl,
          videoUrl: defExp.videoUrl || found.videoUrl,
          subExperiments: defExp.subExperiments?.map((defSub) => {
            const foundSub = found.subExperiments?.find((fs) => fs.id === defSub.id || fs.letter === defSub.letter);
            if (!foundSub) return defSub;
            return {
              ...foundSub,
              youtubeUrl: defSub.youtubeUrl || foundSub.youtubeUrl,
              videoUrl: defSub.videoUrl || foundSub.videoUrl
            };
          })
        };
      });
    }
    saveStorage('ds_lab_experiments', defaultExperiments);
    return defaultExperiments;
  });

  const [activeNavTab, setActiveNavTab] = useState(initialTab);
  const [currentView, setCurrentView] = useState('home');
  const [selectedExperiment, setSelectedExperiment] = useState(null);
  const [selectedSubExperiment, setSelectedSubExperiment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [editorCustomCode, setEditorCustomCode] = useState(null);
  const [editorCustomFilename, setEditorCustomFilename] = useState(null);

  const [isEditStudentOpen, setIsEditStudentOpen] = useState(false);
  const [isAddExpOpen, setIsAddExpOpen] = useState(false);
  const [editingExperiment, setEditingExperiment] = useState(null);
  const [deletingExperiment, setDeletingExperiment] = useState(null);

  const [subModalConfig, setSubModalConfig] = useState({
    isOpen: false,
    parentExperiment: null,
    subExperiment: null
  });

  const handleOpenCodeInEditor = (codeSnippet, filename) => {
    setEditorCustomCode(codeSnippet);
    if (filename) setEditorCustomFilename(filename);
    setActiveNavTab('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveStudent = (updatedStudent) => {
    setStudent(updatedStudent);
    saveStorage('ds_lab_student', updatedStudent);
  };

  const handleSaveExperiments = (newExperiments) => {
    setExperiments(newExperiments);
    saveStorage('ds_lab_experiments', newExperiments);
  };

  const handleAddExperiment = (newExp) => {
    const updated = [...experiments, newExp];
    handleSaveExperiments(updated);
  };

  const handleUpdateExperiment = (updatedExp) => {
    const updated = experiments.map((exp) => (exp.id === updatedExp.id ? updatedExp : exp));
    handleSaveExperiments(updated);
    if (selectedExperiment && selectedExperiment.id === updatedExp.id) {
      setSelectedExperiment(updatedExp);
      if (selectedSubExperiment) {
        const refreshedSub = updatedExp.subExperiments?.find(
          (s) => s.id === selectedSubExperiment.id || s.letter === selectedSubExperiment.letter
        );
        if (refreshedSub) {
          setSelectedSubExperiment(refreshedSub);
        }
      }
    }
  };

  const handleDeleteExperiment = () => {
    if (!deletingExperiment) return;
    const updated = experiments.filter((exp) => exp.id !== deletingExperiment.id);
    handleSaveExperiments(updated);
    setDeletingExperiment(null);
    if (selectedExperiment && selectedExperiment.id === deletingExperiment.id) {
      setCurrentView('home');
      setSelectedExperiment(null);
      setSelectedSubExperiment(null);
    }
  };

  const handleNavigateToExperiment = (exp) => {
    setActiveNavTab('experiments');
    setSelectedExperiment(exp);
    setCurrentView('experiment-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToSubDetails = (parentExp, subExp) => {
    setActiveNavTab('experiments');
    setSelectedExperiment(parentExp);
    setSelectedSubExperiment(subExp);
    setCurrentView('sub-experiment-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubModal = (parentExp, subExp) => {
    setSubModalConfig({
      isOpen: true,
      parentExperiment: parentExp,
      subExperiment: subExp
    });
  };

  const handleCloseSubModal = () => {
    setSubModalConfig({
      isOpen: false,
      parentExperiment: null,
      subExperiment: null
    });
  };

  const handleTabChange = (tabKey) => {
    setActiveNavTab(tabKey);
    if (tabKey === 'experiments' && currentView !== 'home') {
      setCurrentView('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="ds-lab-app ds-lab-embedded">
      <Navbar
        activeTab={activeNavTab}
        onSelectTab={handleTabChange}
        student={student}
        onEditStudent={() => setIsEditStudentOpen(true)}
      />

      <main className={`ds-container ${activeNavTab === 'editor' ? 'ds-container-editor' : ''}`}>
        {activeNavTab === 'experiments' && (
          <>
            {currentView === 'home' && (
              <ExperimentList
                experiments={experiments}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onAddClick={() => setIsAddExpOpen(true)}
                onReadMore={handleNavigateToExperiment}
                onOpenSubExpModal={handleOpenSubModal}
                onEdit={(exp) => setEditingExperiment(exp)}
                onDelete={(exp) => setDeletingExperiment(exp)}
              />
            )}

            {currentView === 'experiment-details' && selectedExperiment && (
              <ExperimentDetails
                experiment={selectedExperiment}
                student={student}
                onEditStudent={() => setIsEditStudentOpen(true)}
                onBack={() => {
                  setCurrentView('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenSubExpModal={handleOpenSubModal}
                onOpenSubExpDetails={(sub) => handleNavigateToSubDetails(selectedExperiment, sub)}
                onOpenInEditor={handleOpenCodeInEditor}
                onEdit={(exp) => setEditingExperiment(exp)}
              />
            )}

            {currentView === 'sub-experiment-details' && selectedExperiment && selectedSubExperiment && (
              <SubExperimentDetails
                parentExperiment={selectedExperiment}
                subExperiment={selectedSubExperiment}
                student={student}
                onEditStudent={() => setIsEditStudentOpen(true)}
                onSelectSubExperiment={(sub) => setSelectedSubExperiment(sub)}
                onBackToExperiment={() => {
                  setCurrentView('experiment-details');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onBackToHome={() => {
                  setCurrentView('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenInEditor={handleOpenCodeInEditor}
                onEditExperiment={(exp) => setEditingExperiment(exp)}
              />
            )}
          </>
        )}

        {activeNavTab === 'modules' && (
          <ModulesView
            experiments={experiments}
            onNavigateToExperiment={handleNavigateToExperiment}
            onNavigateToEditor={handleOpenCodeInEditor}
          />
        )}

        {activeNavTab === 'tools' && <ToolsView />}

        {activeNavTab === 'editor' && (
          <CodeEditorPage
            initialCode={editorCustomCode}
            initialFilename={editorCustomFilename}
          />
        )}
      </main>

      <EditStudentModal
        isOpen={isEditStudentOpen}
        onClose={() => setIsEditStudentOpen(false)}
        student={student}
        onSave={handleSaveStudent}
      />

      <AddExperimentModal
        isOpen={isAddExpOpen}
        onClose={() => setIsAddExpOpen(false)}
        onSave={handleAddExperiment}
        nextExpNumber={experiments.length + 1}
      />

      <EditExperimentModal
        isOpen={Boolean(editingExperiment)}
        onClose={() => setEditingExperiment(null)}
        experiment={editingExperiment}
        onSave={handleUpdateExperiment}
      />

      <SubExperimentModal
        isOpen={subModalConfig.isOpen}
        onClose={handleCloseSubModal}
        parentExperiment={subModalConfig.parentExperiment}
        subExperiment={subModalConfig.subExperiment}
        onReadMore={handleNavigateToSubDetails}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingExperiment)}
        title="Delete Experiment?"
        message={`Are you sure you want to permanently delete "Experiment ${deletingExperiment?.number}: ${deletingExperiment?.title}"? All associated sub-experiments and records will be removed.`}
        onConfirm={handleDeleteExperiment}
        onCancel={() => setDeletingExperiment(null)}
      />
    </div>
  );
}
