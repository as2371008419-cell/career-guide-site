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

type FilterMode = 'all' | 'featured' | 'zero-intern';

function RoleCard({ role }: { role: RoleData }) {
  const isFeatured = role.isFeaturedCoaching;

  return (
    <Link
      to={`/role/${role.slug}`}
      className={`group rounded-[22px] p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 ease-out hover:scale-[1.015] ${
        isFeatured
          ? 'bg-[#1D1D1F] text-white shadow-[0_10px_28px_rgba(0,0,0,0.14)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.2)]'
          : 'bg-white text-[#1D1D1F] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.08)]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <span
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isFeatured ? 'bg-white/10 text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'
            }`}
          >
            <RoleIcon name={role.iconName} className="w-4 h-4" />
          </span>

          {isFeatured ? (
            <span className="text-[10px] font-semibold bg-[#0071E3] text-white px-2.5 py-1 rounded-full leading-none">
              主理人深耕 · 可1v1陪跑
            </span>
          ) : (
            role.zeroInternFriendly && (
              <span className="text-[10px] font-medium bg-[#F5F5F7] text-[#6E6E73] px-2.5 py-1 rounded-full leading-none">
                零实习友好
              </span>
            )
          )}
        </div>

        <h4 className="text-base font-semibold tracking-tight leading-snug">{role.name}</h4>
        <p
          className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${
            isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
          }`}
        >
          {role.tagline}
        </p>
      </div>

      <div
        className={`mt-4 pt-3 border-t flex items-center justify-between gap-1 ${
          isFeatured ? 'border-white/10' : 'border-black/5'
        }`}
      >
        <span
          className={`text-xs font-semibold tabular-nums truncate ${
            isFeatured ? 'text-[#2997FF]' : 'text-[#1D1D1F]'
          }`}
        >
          {role.entrySalaryBadge}
        </span>
        <span
          className={`text-xs font-medium inline-flex items-center shrink-0 ${
            isFeatured ? 'text-[#2997FF]' : 'text-[#0071E3]'
          }`}
        >
          百科
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

export function LifecycleRolesBoard() {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [mobileStage, setMobileStage] = useState<LifecycleStage | 'all'>('all');

  const featuredCount = ROLES.filter((r) => r.isFeaturedCoaching).length;

  const filterRole = (role: RoleData) => {
    if (filterMode === 'featured') return role.isFeaturedCoaching;
    if (filterMode === 'zero-intern') return role.zeroInternFriendly;
    return true;
  };

  const filterButtons: { id: FilterMode; label: string }[] = [
    { id: 'all', label: `全部岗位（${ROLES.length}）` },
    { id: 'featured', label: `仅看可 1v1 陪跑岗（${featuredCount}个）` },
    { id: 'zero-intern', label: '适合零实习入门' },
  ];

  // 仅看陪跑岗模式直接展示紧凑高光 4 卡网格（桌面 4 列 / 手机 1-2 列）
  const isFeaturedOnly = filterMode === 'featured';

  return (
    <div className="space-y-5">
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
                  if (btn.id === 'featured') setMobileStage('all');
                }}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#1D1D1F] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]'
                    : 'bg-white text-[#6E6E73] hover:text-[#1D1D1F] shadow-[0_2px_10px_rgba(0,0,0,0.03)]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {isFeaturedOnly ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLES.filter(filterRole).map((role) => (
            <RoleCard key={role.slug} role={role} />
          ))}
        </div>
      ) : (
        <>
          {/* 移动端分段吸顶阶段 Tab（< lg） */}
          <div className="lg:hidden sticky top-12 z-20 -mx-4 px-4 py-2 bg-[#F5F5F7]/90 backdrop-blur-md border-b border-black/5">
            <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setMobileStage('all')}
                className={`shrink-0 min-h-[38px] px-3.5 rounded-full text-xs font-medium transition-all ${
                  mobileStage === 'all'
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-white text-[#6E6E73]'
                }`}
              >
                全链路
              </button>
              {LIFECYCLE_STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setMobileStage(st.id)}
                  className={`shrink-0 min-h-[38px] px-3.5 rounded-full text-xs font-medium transition-all ${
                    mobileStage === st.id
                      ? 'bg-[#0071E3] text-white'
                      : 'bg-white text-[#6E6E73]'
                  }`}
                >
                  {st.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* 桌面端 4 列全链路串联布局（带阶段箭头） + 移动端按阶段展示 */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            {LIFECYCLE_STAGES.map((stage, stageIdx) => {
              const stageRoles = getRolesByStage(stage.id).filter(filterRole);
              if (stageRoles.length === 0) return null;

              const hiddenOnMobile = mobileStage !== 'all' && mobileStage !== stage.id;

              return (
                <div
                  key={stage.id}
                  className={`${hiddenOnMobile ? 'hidden lg:flex' : 'flex'} flex-col gap-3.5 min-w-0`}
                >
                  {/* 阶段列头 + 右侧串联箭头 */}
                  <div className="flex items-center justify-between gap-2 px-1">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-[#0071E3] tabular-nums">
                          {stage.stepNo}
                        </span>
                        <h3 className="text-sm font-semibold text-[#1D1D1F] truncate">
                          {stage.title.replace(/^阶段 \d+ · /, '')}
                        </h3>
                      </div>
                      <p className="text-[11px] text-[#86868B] mt-0.5 truncate">{stage.subtitle}</p>
                    </div>

                    {stageIdx < LIFECYCLE_STAGES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:inline-flex w-6 h-6 rounded-full bg-white text-[#86868B] items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  {/* 该阶段下的岗位卡牌列表 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                    {stageRoles.map((role) => (
                      <RoleCard key={role.slug} role={role} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
