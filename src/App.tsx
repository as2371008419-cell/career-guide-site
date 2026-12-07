import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { StickyBottomBar } from './components/StickyBottomBar';
import { WeChatModal } from './components/WeChatModal';
import { HomePage } from './pages/HomePage';
import { RoleDetailPage } from './pages/RoleDetailPage';
import { CoachingPage } from './pages/CoachingPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { QuizPage } from './pages/QuizPage';
import { ServicesPage } from './pages/ServicesPage';
import { ResumeLabPage } from './pages/ResumeLabPage';
import { JobsBoardPage } from './pages/JobsBoardPage';
import { siteConfig } from './config/siteConfig';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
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
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="relative min-h-screen flex flex-col bg-[#EEF2F7] text-[#1D1D1F] overflow-x-hidden">
        {/* Apple 液态玻璃底层柔和环境光网（让全站每一块毛玻璃产生真实光学折射） */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#0071E3]/[0.11] blur-[110px]" />
          <div className="absolute top-[22%] -right-28 w-[440px] h-[440px] rounded-full bg-[#38BDF8]/[0.12] blur-[115px]" />
          <div className="absolute bottom-[10%] left-[18%] w-[480px] h-[480px] rounded-full bg-[#818CF8]/[0.09] blur-[120px]" />
          <div className="absolute -bottom-24 right-[12%] w-[420px] h-[420px] rounded-full bg-[#60A5FA]/[0.1] blur-[110px]" />
        </div>

        <Navbar onOpenWeChat={openWeChat} />

        {/* 主内容层 */}
        <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 pt-6 sm:pt-10 pb-24">
          <Routes>
            <Route path="/" element={<HomePage onOpenWeChat={openWeChat} />} />
            <Route path="/role/:slug" element={<RoleDetailPage onOpenWeChat={openWeChat} />} />
            <Route path="/quiz" element={<QuizPage onOpenWeChat={openWeChat} />} />
            <Route path="/resume-lab" element={<ResumeLabPage onOpenWeChat={openWeChat} />} />
            <Route path="/coaching" element={<CoachingPage onOpenWeChat={openWeChat} />} />
            <Route path="/jobs" element={<JobsBoardPage onOpenWeChat={openWeChat} />} />
            <Route path="/resources" element={<ResourcesPage onOpenWeChat={openWeChat} />} />
            <Route path="/services" element={<ServicesPage onOpenWeChat={openWeChat} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Apple 液态玻璃极简注脚页脚 */}
          <footer className="mt-16 pt-6 border-t border-white/70 text-xs text-[#86868B] flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-medium text-[#6E6E73]">{siteConfig.brandName}</p>
            <p>互联网全链路 18 岗百科 · MBTI 深度测岗 · 校招实习直投库 · 1v1 求职陪跑</p>
          </footer>
        </main>

        {/* 底部全站常驻 Apple 液态玻璃悬浮转化栏 */}
        <StickyBottomBar onOpenWeChat={openWeChat} />

        {/* visionOS 液态玻璃微信弹窗 */}
        <WeChatModal
          open={weChatOpen}
          source={weChatSource}
          keyword={weChatKeyword}
          onClose={() => setWeChatOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
