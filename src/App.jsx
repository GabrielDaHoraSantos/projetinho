import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PAGE_TITLE } from './shared/constants';
import { createStore } from './shared/mockApi';
import { useStore } from './hooks/useStore';
import { SiteLayout } from './components/SiteLayout';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { CharactersPage } from './pages/CharactersPage';
import { CampaignsPage } from './pages/CampaignsPage';
import { DicePage } from './pages/DicePage';
import { SystemsPage } from './pages/SystemsPage';
import { ProjectPage } from './pages/ProjectPage';
import { AboutPage } from './pages/AboutPage';
import { HelpPage } from './pages/HelpPage';
import { ApiPage } from './pages/ApiPage';
import { ProfilePage } from './pages/ProfilePage';
import { CharacterDetailPage } from './pages/CharacterDetailPage';
import { CampaignDetailPage } from './pages/CampaignDetailPage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Sidebar } from './components/Sidebar';
import { apiClient } from './shared/apiClient';

const store = createStore();

export function App() {
  const state = useStore(store);

  const services = React.useMemo(
    () => ({
      store,
      state,
      api: apiClient,
    }),
    [state],
  );

  return (
    <SiteLayout pageTitle={PAGE_TITLE}>
      <div className="app-shell">
        <Sidebar />
        <div className="content-shell">
          <Routes>
            <Route path="/" element={<HomePage {...services} />} />
            <Route path="/login" element={<LoginPage {...services} />} />
            <Route path="/cadastro" element={<RegisterPage {...services} />} />
            <Route path="/dashboard" element={<DashboardPage {...services} />} />
            <Route path="/personagens" element={<CharactersPage {...services} />} />
            <Route path="/campanhas" element={<CampaignsPage {...services} />} />
            <Route path="/dados" element={<DicePage {...services} />} />
            <Route path="/sistemas" element={<SystemsPage {...services} />} />
            <Route path="/projeto" element={<ProjectPage {...services} />} />
            <Route path="/sobre" element={<AboutPage {...services} />} />
            <Route path="/ajuda" element={<HelpPage {...services} />} />
            <Route path="/api" element={<ApiPage {...services} />} />
            <Route path="/perfil" element={<ProfilePage {...services} />} />
            <Route path="/personagem" element={<CharacterDetailPage {...services} />} />
            <Route path="/campanha" element={<CampaignDetailPage {...services} />} />
            <Route path="/historico" element={<HistoryPage {...services} />} />
            <Route path="/configuracoes" element={<SettingsPage {...services} />} />
            <Route path="*" element={<NotFoundPage {...services} />} />
          </Routes>
        </div>
      </div>
    </SiteLayout>
  );
}
