import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { StickyBottomBar } from './components/StickyBottomBar';
import { WeChatModal } from './components/WeChatModal';
import { HomePage } from './pages/HomePage';
import { RoleDetailPage } from './pages/RoleDetailPage';
import { CoachingPage } from './pages/CoachingPage';
import { ResourcesPage } from './pages/ResourcesPage';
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
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 overflow-x-hidden">
        <Navbar onOpenWeChat={openWeChat} />

        {/* 预留 pb-24（>= pb-20）确保底部常驻悬浮栏绝不遮挡页面最底部内容 */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 sm:pt-7 pb-24">
          <Routes>
            <Route path="/" element={<HomePage onOpenWeChat={openWeChat} />} />
            <Route path="/role/:slug" element={<RoleDetailPage onOpenWeChat={openWeChat} />} />
            <Route path="/coaching" element={<CoachingPage onOpenWeChat={openWeChat} />} />
            <Route path="/resources" element={<ResourcesPage onOpenWeChat={openWeChat} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* 极简页脚 */}
          <footer className="mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-400 space-y-1">
            <p className="font-medium text-slate-500">{siteConfig.brandName}</p>
            <p>专注海外投放 · 海外达人媒介运营 · 电商运营 · 商务销售 4 大垂类求职辅导</p>
          </footer>
        </main>

        {/* 底部全站常驻悬浮转化栏 */}
        <StickyBottomBar onOpenWeChat={openWeChat} />

        {/* 全局微信联系弹窗 */}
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
