import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeMotionProvider } from './context/ThemeMotionContext';
import { SiteHeader } from './components/dsk/SiteHeader';
import { BottomDock } from './components/dsk/BottomDock';
import { Footer } from './components/dsk/Footer';
import { PackModal } from './components/dsk/PackModal';
import { HomePage } from './pages/HomePage';
import { RolesPage } from './pages/RolesPage';
import { SkillsPage } from './pages/SkillsPage';
import { PackPage } from './pages/PackPage';

export function App() {
  const [packModalOpen, setPackModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState<string | undefined>(undefined);

  const handleOpenPackModal = (sourceNote?: string) => {
    setModalSource(sourceNote);
    setPackModalOpen(true);
  };

  return (
    <ThemeMotionProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        {/* 使用 overflow-x-clip 绝不使用 overflow-x-hidden，确保 Sticky 区块正常吸附 */}
        <div className="min-h-screen flex flex-col overflow-x-clip bg-[var(--color-bg)] text-[var(--color-txt)]">
          {/* 轻量化胶片颗粒纹理层 */}
          <div className="film-grain" aria-hidden="true" />

          {/* 顶部极简控制栏 */}
          <SiteHeader onOpenPackModal={handleOpenPackModal} />

          {/* 四大核心页面路由 */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage onOpenPackModal={handleOpenPackModal} />} />
              <Route path="/roles" element={<RolesPage onOpenPackModal={handleOpenPackModal} />} />
              <Route
                path="/roles/:slug"
                element={<RolesPage onOpenPackModal={handleOpenPackModal} />}
              />
              <Route
                path="/skills"
                element={<SkillsPage onOpenPackModal={handleOpenPackModal} />}
              />
              <Route path="/pack" element={<PackPage onOpenPackModal={handleOpenPackModal} />} />

              {/* 旧版兼容路由平滑重定向，避免外部书签失效 */}
              <Route path="/role/:slug" element={<RolesPage onOpenPackModal={handleOpenPackModal} />} />
              <Route path="/jobs" element={<Navigate to="/roles" replace />} />
              <Route path="/quiz" element={<Navigate to="/roles" replace />} />
              <Route path="/resume" element={<Navigate to="/skills#resume" replace />} />
              <Route path="/coaching" element={<Navigate to="/skills" replace />} />
              <Route path="/coaching-hub" element={<Navigate to="/skills" replace />} />
              <Route path="/resources" element={<Navigate to="/pack" replace />} />
              <Route path="/services" element={<Navigate to="/pack" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* 大结构建筑感页脚（含底部 Dock 避让留白） */}
          <Footer onOpenPackModal={handleOpenPackModal} />

          {/* 底部居中悬浮矩形 Dock + 反色全屏目录抽屉 */}
          <BottomDock onOpenPackModal={handleOpenPackModal} />

          {/* ¥199 全套资料包二维码与复制微信弹窗 */}
          <PackModal
            open={packModalOpen}
            onClose={() => setPackModalOpen(false)}
            sourceNote={modalSource}
          />
        </div>
      </BrowserRouter>
    </ThemeMotionProvider>
  );
}

export default App;
