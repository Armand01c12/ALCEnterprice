
import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, useNavigate } from 'react-router-dom';
import WelcomeScreen from './screens/WelcomeScreen';
import UploadScreen from './screens/UploadScreen';
import GenerateScreen from './screens/GenerateScreen';
import ProposalsScreen from './screens/ProposalsScreen';
import DetailsScreen from './screens/DetailsScreen';
import ShareScreen from './screens/ShareScreen';
import HistoryScreen from './screens/HistoryScreen';
import { Proposal, AppState } from './types';

interface AppContextType {
  state: AppState;
  setOriginalImage: (img: string) => void;
  setProposals: (proposals: Proposal[]) => void;
  setSelectedStyle: (style: string) => void;
  setIsGenerating: (gen: boolean) => void;
  resetState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp debe usarse dentro de un AppProvider");
  return context;
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    originalImage: null,
    proposals: [],
    selectedStyle: 'Moderno',
    isGenerating: false,
  });

  const setOriginalImage = (img: string) => setState(prev => ({ ...prev, originalImage: img }));
  const setProposals = (proposals: Proposal[]) => setState(prev => ({ ...prev, proposals }));
  const setSelectedStyle = (selectedStyle: string) => setState(prev => ({ ...prev, selectedStyle }));
  const setIsGenerating = (isGenerating: boolean) => setState(prev => ({ ...prev, isGenerating }));
  const resetState = () => setState({
    originalImage: null,
    proposals: [],
    selectedStyle: 'Moderno',
    isGenerating: false,
  });

  return (
    <AppContext.Provider value={{ state, setOriginalImage, setProposals, setSelectedStyle, setIsGenerating, resetState }}>
      <HashRouter>
        <div className="max-w-md mx-auto bg-background-light dark:bg-background-dark min-h-screen relative overflow-x-hidden">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/upload" element={<UploadScreen />} />
            <Route path="/generate" element={<GenerateScreen />} />
            <Route path="/proposals" element={<ProposalsScreen />} />
            <Route path="/details/:id" element={<DetailsScreen />} />
            <Route path="/share" element={<ShareScreen />} />
            <Route path="/history" element={<HistoryScreen />} />
          </Routes>
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;
