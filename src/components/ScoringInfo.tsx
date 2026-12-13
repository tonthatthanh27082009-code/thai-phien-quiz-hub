import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { useState } from 'react';
import type { ScoringConfig } from '@shared/types';
import { formatScore } from '../lib/format';

interface ScoringInfoProps {
  config: ScoringConfig;
  defaultOpen?: boolean;
}

export function ScoringInfo({ config, defaultOpen = false }: ScoringInfoProps) {
  const [open, setOpen] = useState(defaultOpen);
  const b = config.basePointsPerQuestion;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium text-slate-700 hover:text-slate-900"
      >
        <span className="inline-flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-accent" />
          Cách tính điểm & xếp hạng
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {open && (
        <div className="space-y-1.5 border-t border-slate-200 px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
          <p>
            • <strong>Trắc nghiệm 4 lựa chọn:</strong> Đúng +{formatScore(b)} điểm, sai hoặc bỏ
            trống 0 điểm.
          </p>
          {config.tfScoringMode === 'graduated' ? (
            <p>
              • <strong>Trắc nghiệm Đúng/Sai (4 ý, thang lũy tiến THPT 2025):</strong> Đúng 1 ý được{' '}
              {formatScore(b * 0.1)}, 2 ý được {formatScore(b * 0.25)}, 3 ý được{' '}
              {formatScore(b * 0.5)}, đúng cả 4 ý được {formatScore(b)} điểm.
            </p>
          ) : (
            <p>
              • <strong>Trắc nghiệm Đúng/Sai (4 ý, chia đều):</strong> Mỗi ý đúng được{' '}
              {formatScore(b * 0.25)} điểm (tối đa {formatScore(b)} điểm).
            </p>
          )}
          {config.speedBonusMax > 0 ? (
            <p>
              • <strong>Điểm thưởng tốc độ:</strong> Tối đa +{formatScore(config.speedBonusMax)}{' '}
              điểm khi hoàn thành nhanh hơn mốc {config.targetSecondsPerQuestion} giây/câu, nhân
              theo tỉ lệ độ chính xác (không lấn át độ chính xác).
            </p>
          ) : (
            <p>
              • <strong>Ưu tiên độ chính xác:</strong> Điểm số hoàn toàn dựa trên kết quả trả lời
              kiến thức từng câu; câu sai hoặc chưa trả lời nhận 0 điểm.
            </p>
          )}
          <p>
            • <strong>Thứ tự xếp hạng:</strong> Điểm cao hơn → thời gian hoàn thành ngắn hơn → thời
            điểm lưu sớm hơn.
          </p>
        </div>
      )}
    </div>
  );
}
