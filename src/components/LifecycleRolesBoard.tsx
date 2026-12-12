import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  LIFECYCLE_STAGES,
  ROLES,
  getRolesByStage,
  type LifecycleStage,
  type RoleData,
} from '../data/roles';
import { RoleIcon } from './RoleIcon';
import { BlurFade } from './motion/BlurFade';
import { SpotlightCard } from './motion/SpotlightCard';

type FilterMode = 'all' | 'featured' | 'zero-intern';

function RoleCard({ role }: { role: RoleData }) {
  const isFeatured = role.isFeaturedCoaching;

  const innerContent = (
    <>
      <div className="relative z-10 min-w-0">
        <div className="flex items-start justify-between gap-1.5 mb-2.5 sm:mb-3">
          <span
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isFeatured ? 'bg-white/10 text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'
            }`}
          >
            <RoleIcon name={role.iconName} className="w-4 h-4" />
          </span>

          {isFeatured ? (
            <span className="text-[10px] font-semibold bg-[#0071E3] text-white px-2 py-1 rounded-full leading-none whitespace-nowrap shrink-0">
              <span className="sm:hidden">可1v1陪跑</span>
              <span className="hidden sm:inline">主理人深耕 · 可1v1陪跑</span>
            </span>
          ) : (
            role.zeroInternFriendly && (
              <span className="text-[10px] font-medium bg-[#F5F5F7] text-[#6E6E73] px-2 py-1 rounded-full leading-none whitespace-nowrap shrink-0">
                <span className="sm:hidden">零实习</span>
                <span className="hidden sm:inline">零实习友好</span>
              </span>
            )
          )}
        </div>

        <h4 className="text-[14px] sm:text-base font-semibold tracking-tight leading-snug">
          {role.name}
        </h4>
        <p
          className={`mt-1.5 text-[11px] sm:text-xs leading-relaxed line-clamp-2 ${
            isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
          }`}
        >
          {role.tagline}
        </p>
      </div>

      <div
        className={`relative z-10 mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t flex items-center justify-between gap-1 ${
          isFeatured ? 'border-white/10' : 'border-black/5'
        }`}
      >
        <span
          className={`text-[11px] sm:text-xs font-semibold tabular-nums truncate ${
            isFeatured ? 'text-[#2997FF]' : 'text-[#1D1D1F]'
          }`}
        >
          {role.entrySalaryBadge}
        </span>
        <span
          className={`text-[11px] sm:text-xs font-medium inline-flex items-center shrink-0 ${
            isFeatured ? 'text-[#2997FF]' : 'text-[#0071E3]'
          }`}
        >
          百科
          <ChevronRight className="w-3.5 h-3.5 transition-transform" />
        </span>
      </div>
    </>
  );

  if (isFeatured) {
    return (
      <Link to={`/roles/${role.slug}`} className="block min-w-0">
        <SpotlightCard className="h-full card-3d-dark text-white rounded-[20px] sm:rounded-[22px] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 ease-out active:scale-[0.98]">
          {innerContent}
        </SpotlightCard>
      </Link>
    );
  }

  return (
    <Link
      to={`/roles/${role.slug}`}
      className="group card-3d-light text-[#1D1D1F] rounded-[20px] sm:rounded-[22px] p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 ease-out active:scale-[0.98] min-w-0"
    >
      {innerContent}
    </Link>
  );
}

export function LifecycleRolesBoard() {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [selectedStage, setSelectedStage] = useState<LifecycleStage | 'all'>('all');

  const featuredCount = ROLES.filter((r) => r.isFeaturedCoaching).length;

  const filterRole = (role: RoleData) => {
    if (filterMode === 'featured') return role.isFeaturedCoaching;
    if (filterMode === 'zero-intern') return role.zeroInternFriendly;
    return true;
  };

  const filterButtons: { id: FilterMode; label: string }[] = [
    { id: 'all', label: `全部岗位（${ROLES.length}）` },
    { id: 'featured', label: `仅看可 1v1 陪跑（${featuredCount}个）` },
    { id: 'zero-intern', label: '适合零实习入门' },
  ];

  const isFeaturedOnly = filterMode === 'featured';

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 顶部筛选胶囊 */}
      <div className="-mx-4 px-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 w-max py-0.5">
          {filterButtons.map((btn) => {
            const active = filterMode === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  setFilterMode(btn.id);
                  if (btn.id === 'featured') setSelectedStage('all');
                }}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#1D1D1F]/90 backdrop-blur-md text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)] border border-white/15'
                    : 'glass-pill text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {isFeaturedOnly ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {ROLES.filter(filterRole).map((role, idx) => (
            <BlurFade key={role.slug} delay={idx * 0.06}>
              <RoleCard role={role} />
            </BlurFade>
          ))}
        </div>
      ) : (
        <>
          {/* 产品全生命周期 4 阶段逻辑导航条 */}
          <div className="glass-panel rounded-[22px] p-2 sm:p-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none lg:grid lg:grid-cols-5">
              <button
                type="button"
                onClick={() => setSelectedStage('all')}
                className={`shrink-0 min-h-[42px] px-3.5 rounded-2xl text-xs font-semibold transition-all text-center ${
                  selectedStage === 'all'
                    ? 'bg-[#1D1D1F] text-white shadow-[0_4px_12px_rgba(0,0,0,0.16)]'
                    : 'bg-white/60 text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                全链路总览（{ROLES.filter(filterRole).length}）
              </button>

              {LIFECYCLE_STAGES.map((st) => {
                const count = getRolesByStage(st.id).filter(filterRole).length;
                const active = selectedStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStage(active ? 'all' : st.id)}
                    className={`shrink-0 min-h-[42px] px-3 rounded-2xl text-left transition-all flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-[#0071E3] text-white shadow-[0_4px_14px_rgba(0,113,227,0.3)]'
                        : 'bg-white/70 text-[#1D1D1F] hover:bg-white'
                    }`}
                  >
                    <span className="text-xs font-semibold whitespace-nowrap">
                      <span className={active ? 'text-white/80 mr-1' : 'text-[#0071E3] mr-1'}>
                        {st.stepNo}
                      </span>
                      {st.shortTitle.replace(/^\d+\s*/, '')}
                    </span>
                    <span
                      className={`text-[10px] font-semibold tabular-nums px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-[#F5F5F7] text-[#6E6E73]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 阶段区块依次 BlurFade 柔和浮现 */}
          <div
            className={
              selectedStage === 'all'
                ? 'grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-4 items-start'
                : 'grid grid-cols-1 gap-4'
            }
          >
            {LIFECYCLE_STAGES.map((stage, stageIdx) => {
              if (selectedStage !== 'all' && selectedStage !== stage.id) return null;
              const stageRoles = getRolesByStage(stage.id).filter(filterRole);
              if (stageRoles.length === 0) return null;

              return (
                <BlurFade key={stage.id} delay={stageIdx * 0.06} className="min-w-0">
                  <div className="glass-panel rounded-[24px] p-3 sm:p-4 lg:p-3.5 flex flex-col gap-3 min-w-0">
                    <div className="flex items-center justify-between gap-2 px-0.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-semibold bg-[#0071E3]/10 text-[#0071E3] px-2 py-0.5 rounded-full tabular-nums">
                            {stage.stepNo}
                          </span>
                          <h3 className="text-sm sm:text-[15px] font-semibold text-[#1D1D1F] truncate">
                            {stage.title.replace(/^阶段 \d+ · /, '')}
                          </h3>
                        </div>
                        <p className="text-[11px] text-[#6E6E73] mt-1 truncate">{stage.subtitle}</p>
                      </div>

                      {selectedStage === 'all' && stageIdx < LIFECYCLE_STAGES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden lg:inline-flex w-6 h-6 rounded-full bg-white text-[#86868B] items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    <div
                      className={
                        selectedStage === 'all'
                          ? 'grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3'
                          : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5'
                      }
                    >
                      {stageRoles.map((role) => (
                        <RoleCard key={role.slug} role={role} />
                      ))}
                    </div>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
