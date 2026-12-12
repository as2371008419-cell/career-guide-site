import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { StickyBottomBar } from './components/StickyBottomBar';
import { WeChatModal } from './components/WeChatModal';
import { BrandLogo } from './components/BrandLogo';
import { HomePage } from './pages/HomePage';
import { RolesCenterPage } from './pages/RolesCenterPage';
import { CoachingHubPage } from './pages/CoachingHubPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function LegacyRoleRedirect() {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/roles/${slug}` : '/roles'} replace />;
}

export function App() {
  const [weChatOpen, setWeChatOpen] = useState(false);
  const [weChatSource, setWeChatSource] = useState<string | undefined>(undefined);
  const [weChatKeyword, setWeChatKeyword] = useState<string | undefined>(undefined);

  const openWeChat = (source?: string, keyword?: string) => {
    setWeChatSource(source);
    setWeChatKeyword(keyword);
    setWeChatOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollHandler />
        {/* overflow-x-clip 避免横向溢出同时不破坏 StickyShowcase / 吸顶栏的 position: sticky */}
        <div className="relative min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F] overflow-x-clip">
          {/* 精密点阵底纹 + 多层柔和极光环境光网，丰富画面景深 */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-architect-grid"
          >
            <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#0071E3]/[0.11] blur-[120px]" />
            <div className="absolute top-[20%] -right-28 w-[480px] h-[480px] rounded-full bg-[#6366F1]/[0.1] blur-[125px]" />
            <div className="absolute bottom-[8%] left-[18%] w-[460px] h-[460px] rounded-full bg-[#38BDF8]/[0.09] blur-[120px]" />
          </div>

          <Navbar onOpenWeChat={openWeChat} />

          <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 pt-6 sm:pt-10 pb-24">
            <Routes>
              {/* 核心 3 个界面：首页概览 / 岗位与测岗中心 / 资料与辅导陪跑 */}
              <Route path="/" element={<HomePage onOpenWeChat={openWeChat} />} />
              <Route path="/roles" element={<RolesCenterPage onOpenWeChat={openWeChat} />} />
              <Route path="/roles/:slug" element={<RolesCenterPage onOpenWeChat={openWeChat} />} />
              <Route path="/coaching" element={<CoachingHubPage onOpenWeChat={openWeChat} />} />

              {/* 历史路由平滑跳转，避免外部书签失效 */}
              <Route path="/role/:slug" element={<LegacyRoleRedirect />} />
              <Route path="/quiz" element={<Navigate to="/roles?tab=quiz" replace />} />
              <Route path="/resources" element={<Navigate to="/coaching#resources" replace />} />
              <Route path="/resume-lab" element={<Navigate to="/coaching#resume-cases" replace />} />
              <Route path="/services" element={<Navigate to="/coaching#services" replace />} />
              <Route path="/jobs" element={<Navigate to="/roles" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <footer className="mt-16 pt-6 border-t border-black/5 text-xs text-[#86868B] flex flex-col sm:flex-row items-center justify-between gap-3">
              <BrandLogo size="sm" showText showTagline />
              <p>互联网全链路 18 岗百科 · 30 秒智能测岗 · 免费资源与 1v1 陪跑</p>
            </footer>
          </main>

          <StickyBottomBar onOpenWeChat={openWeChat} />

          <WeChatModal
            open={weChatOpen}
            source={weChatSource}
            keyword={weChatKeyword}
            onClose={() => setWeChatOpen(false)}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
