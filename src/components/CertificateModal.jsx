import React, { useEffect, useState } from 'react';
import { Award, Download, X } from 'lucide-react';
import Mascot from './Mascot.jsx';

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCanvasVoltio(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft golden aura
  ctx.fillStyle = 'rgba(255, 200, 0, 0.16)';
  ctx.beginPath();
  ctx.arc(0, 0, 68, 0, Math.PI * 2);
  ctx.fill();

  // Crown
  ctx.fillStyle = '#FFC800';
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-22, -46);
  ctx.lineTo(-26, -64);
  ctx.lineTo(-10, -54);
  ctx.lineTo(0, -68);
  ctx.lineTo(10, -54);
  ctx.lineTo(26, -64);
  ctx.lineTo(22, -46);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Battery cap
  ctx.fillStyle = '#1CB0F6';
  drawRoundedRect(ctx, -16, -48, 32, 12, 5);
  ctx.fill();
  ctx.stroke();

  // Body
  ctx.fillStyle = '#FFC800';
  drawRoundedRect(ctx, -38, -38, 76, 84, 24);
  ctx.fill();
  ctx.stroke();

  // White face visor
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, -27, -22, 54, 40, 14);
  ctx.fill();
  ctx.stroke();

  // Joyful crescent eyes (^ ^)
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-13, -4, 6, Math.PI, 0, false);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(13, -4, 6, Math.PI, 0, false);
  ctx.stroke();

  // Smile
  ctx.fillStyle = '#FF4B4B';
  ctx.beginPath();
  ctx.moveTo(-10, 4);
  ctx.quadraticCurveTo(0, 18, 10, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Medal
  ctx.fillStyle = '#1CB0F6';
  ctx.beginPath();
  ctx.moveTo(-10, 18);
  ctx.lineTo(-4, 30);
  ctx.lineTo(4, 30);
  ctx.lineTo(10, 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FFD426';
  ctx.beginPath();
  ctx.arc(0, 32, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function generateCertificatePng({ studentName, xp, averageAccuracy, dateText }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext('2d');

  // Deep navy background gradient
  const bg = ctx.createLinearGradient(0, 0, 1200, 850);
  bg.addColorStop(0, '#0F172A');
  bg.addColorStop(0.5, '#1E293B');
  bg.addColorStop(1, '#0F172A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 850);

  // Subtle circuit decorative corner traces
  ctx.strokeStyle = 'rgba(28, 176, 246, 0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(60, 160);
  ctx.lineTo(140, 160);
  ctx.lineTo(180, 120);
  ctx.lineTo(180, 60);
  ctx.moveTo(1140, 690);
  ctx.lineTo(1060, 690);
  ctx.lineTo(1020, 730);
  ctx.lineTo(1020, 790);
  ctx.stroke();

  // Outer gold border
  ctx.strokeStyle = '#FFC800';
  ctx.lineWidth = 8;
  drawRoundedRect(ctx, 32, 32, 1136, 786, 28);
  ctx.stroke();

  // Inner blue border
  ctx.strokeStyle = 'rgba(28, 176, 246, 0.55)';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, 50, 50, 1100, 750, 20);
  ctx.stroke();

  // Top Header: VoltQuest Academy
  ctx.fillStyle = '#1CB0F6';
  ctx.font = '900 26px Nunito, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('⚡ VOLTQUEST · ACADEMIA DE CIRCUITOS EN CD', 600, 112);

  // Main Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 48px Nunito, system-ui, sans-serif';
  ctx.fillText('CERTIFICADO DE EXCELENCIA', 600, 172);

  // Champion Voltio
  drawCanvasVoltio(ctx, 600, 282);

  // Subtitle
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '700 22px Nunito, system-ui, sans-serif';
  ctx.fillText('Se otorga el presente reconocimiento a:', 600, 385);

  // Student Name
  ctx.fillStyle = '#FFC800';
  ctx.font = '900 50px Nunito, system-ui, sans-serif';
  ctx.fillText(studentName, 600, 448, 980);

  // Gold underline under name
  ctx.strokeStyle = 'rgba(255, 200, 0, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(260, 468);
  ctx.lineTo(940, 468);
  ctx.stroke();

  // Honor title
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '800 28px Nunito, system-ui, sans-serif';
  ctx.fillText('Maestro de Circuitos en Corriente Directa', 600, 520);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 19px Nunito, system-ui, sans-serif';
  ctx.fillText(
    'Por completar satisfactoriamente las 3 unidades y los 6 niveles del programa.',
    600,
    556
  );

  // 3 Metric Badges
  const stats = [
    { label: 'XP TOTAL', value: `${xp} XP`, color: '#FFC800' },
    { label: 'PRECISIÓN PROMEDIO', value: `${averageAccuracy}%`, color: '#58CC02' },
    { label: 'NIVELES COMPLETADOS', value: '6 / 6', color: '#1CB0F6' },
  ];

  stats.forEach((st, idx) => {
    const bx = 175 + idx * 290;
    const by = 595;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.strokeStyle = st.color;
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, bx, by, 260, 96, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '800 15px Nunito, system-ui, sans-serif';
    ctx.fillText(st.label, bx + 130, by + 32);

    ctx.fillStyle = st.color;
    ctx.font = '900 32px Nunito, system-ui, sans-serif';
    ctx.fillText(st.value, bx + 130, by + 72);
  });

  // Footer Date & Signature
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '700 18px Nunito, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Fecha: ${dateText}`, 92, 756);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFC800';
  ctx.font = '800 19px Nunito, system-ui, sans-serif';
  ctx.fillText('Voltio · Mentor Oficial de VoltQuest', 1108, 756);

  return canvas.toDataURL('image/png');
}

/**
 * Downloadable certificate modal unlocked upon completing all 6 levels.
 */
export default function CertificateModal({
  open,
  onClose,
  xp,
  averageAccuracy,
  completedCount,
}) {
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [open, onClose]);

  if (!open) return null;

  const displayName = studentName.trim() || 'Estudiante de VoltQuest';
  const dateText = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(new Date());

  const handleDownloadPng = () => {
    const dataUrl = generateCertificatePng({
      studentName: displayName,
      xp,
      averageAccuracy,
      dateText,
    });
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'VoltQuest-Certificado.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/65 p-2.5 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-pop-in max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-[#D97706] dark:bg-amber-950 dark:text-[#FFC800]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                Curso Completado ({completedCount}/6)
              </p>
              <h2
                id="cert-modal-title"
                className="text-lg font-black text-slate-900 dark:text-slate-100 sm:text-xl"
              >
                Tu Certificado de VoltQuest
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar certificado"
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Name Input */}
        <div className="mt-4">
          <label
            htmlFor="cert-student-name"
            className="mb-1.5 block text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400"
          >
            Nombre completo en el certificado
          </label>
          <input
            id="cert-student-name"
            type="text"
            maxLength={48}
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Escribe tu nombre completo..."
            className="w-full rounded-2xl border-2 border-slate-300 bg-slate-50 px-4 py-2.5 text-base font-black text-slate-900 outline-none focus:border-[#FFC800] focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
          />
        </div>

        {/* Live Certificate Preview Card */}
        <div className="mt-4 rounded-3xl border-4 border-[#FFC800] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 text-center text-white shadow-xl sm:p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#1CB0F6]">
            ⚡ VoltQuest · Circuitos en CD
          </p>
          <h3 className="mt-1 text-xl font-black tracking-tight text-white sm:text-2xl">
            CERTIFICADO DE EXCELENCIA
          </h3>

          <div className="my-3 flex justify-center">
            <Mascot mood="champion" size="md" layout="column" animate={false} />
          </div>

          <p className="text-xs font-bold text-slate-300">Se otorga el presente reconocimiento a:</p>
          <p className="mt-1 break-words text-2xl font-black text-[#FFC800] sm:text-3xl">
            {displayName}
          </p>
          <div className="mx-auto my-2 h-0.5 w-48 bg-amber-400/40" />
          <p className="text-sm font-extrabold text-slate-100 sm:text-base">
            Maestro de Circuitos en Corriente Directa
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl border border-amber-400/40 bg-slate-950/60 p-2">
              <span className="block text-[10px] font-bold text-slate-400">XP TOTAL</span>
              <span className="text-sm font-black text-[#FFC800] sm:text-base">{xp} XP</span>
            </div>
            <div className="rounded-xl border border-emerald-400/40 bg-slate-950/60 p-2">
              <span className="block text-[10px] font-bold text-slate-400">PRECISIÓN</span>
              <span className="text-sm font-black text-[#58CC02] sm:text-base">
                {averageAccuracy}%
              </span>
            </div>
            <div className="rounded-xl border border-sky-400/40 bg-slate-950/60 p-2">
              <span className="block text-[10px] font-bold text-slate-400">NIVELES</span>
              <span className="text-sm font-black text-[#1CB0F6] sm:text-base">6 / 6</span>
            </div>
          </div>

          <p className="mt-4 text-[11px] font-bold text-slate-400">Emitido el {dateText}</p>
        </div>

        {/* Download CTA */}
        <button
          type="button"
          onClick={handleDownloadPng}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#46A302] bg-[#58CC02] px-6 py-3.5 text-base font-black uppercase tracking-wide text-white shadow-md transition-all hover:brightness-105 active:translate-y-1 active:border-b-0"
        >
          <Download className="h-5 w-5" />
          Descargar PNG
        </button>
      </div>
    </div>
  );
}
