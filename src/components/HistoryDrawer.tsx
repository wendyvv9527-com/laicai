import { Trash2, X } from 'lucide-react';
import { SavedFortuneRecord } from '../types/temple';

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  records: SavedFortuneRecord[];
  onSelectRecord: (record: SavedFortuneRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryDrawer({
  open,
  onClose,
  records,
  onSelectRecord,
  onDeleteRecord,
  onClearAll,
}: HistoryDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A1B12]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="签簿记录"
    >
      <button
        type="button"
        aria-label="关闭签簿"
        onClick={onClose}
        className="flex-1 cursor-pointer"
      />

      <aside className="flex h-full w-full max-w-md flex-col border-l border-[#B88228]/35 bg-[#FCF7ED] text-[#2A1B12] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#B88228]/25 px-6 py-5">
          <div>
            <h2 className="font-calligraphy text-2xl tracking-[0.2em] text-[#9E2018]">签簿</h2>
            <p className="mt-0.5 text-xs text-[#6A4E38]">过往所求灵签（共 {records.length} 签）</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#B88228]/35 text-[#5C4430] transition-colors hover:border-[#9E2018] hover:text-[#9E2018]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {records.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-sm font-medium text-[#5C4430]">暂未收入灵签</p>
              <p className="mt-2 text-xs leading-6 text-[#85694E]">
                完成敬香、许愿并展签解意后，您的每一次求签结果都会自动妥帖保存于此。
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#B88228]/20">
              {records.map((rec) => {
                const dateLabel = new Date(rec.timestamp).toLocaleDateString('zh-CN', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });
                return (
                  <li key={rec.id} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectRecord(rec);
                          onClose();
                        }}
                        className="flex-1 cursor-pointer text-left transition-colors hover:text-[#9E2018]"
                      >
                        <div className="flex items-center gap-2 text-xs text-[#9E2018]">
                          <span className="font-semibold">{rec.lot.numeral}</span>
                          <span aria-hidden="true">·</span>
                          <span>{rec.lot.grade}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#85694E] tabular-nums">{dateLabel}</span>
                        </div>
                        <p className="mt-1 text-base font-semibold tracking-[0.06em] text-[#2A1B12]">
                          {rec.lot.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#6A4E38]">
                          {rec.wishCategoryLabel}：{rec.wishText}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteRecord(rec.id)}
                        aria-label={`删除 ${rec.lot.numeral}`}
                        className="mt-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#9A7E62] transition-colors hover:text-[#B82B22]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {records.length > 0 && (
          <div className="border-t border-[#B88228]/25 px-6 py-4">
            <button
              type="button"
              onClick={onClearAll}
              className="w-full cursor-pointer border border-[#B88228]/35 bg-[#F6EDDC] py-2.5 text-xs font-medium tracking-[0.16em] text-[#5C4430] transition-colors hover:border-[#B82B22] hover:text-[#9E2018]"
            >
              清空签簿
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
