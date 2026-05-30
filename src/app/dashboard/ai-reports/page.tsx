'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/Card';

interface AIInsight {
  id: string;
  type: string;
  content: string;
  createdAt: string;
}

export default function AIReportsPage() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchInsights = async () => {
    try {
      const res = await fetch('/api/ai-reports');
      if (res.ok) {
        const data = await res.json();
        setInsights(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const handleGenerateReport = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/ai/process', { method: 'POST' });
      if (res.ok) {
        await fetchInsights();
      } else {
        alert('Gagal membuat laporan AI');
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <div className="p-8">Memuat laporan AI...</div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-display-sm text-[var(--color-ink-deep)] mb-2">Laporan & Insight AI</h1>
          <p className="text-body-sm text-[var(--color-charcoal)]">
            Analisis bisnis otomatis menggunakan teknologi Gemini AI.
          </p>
        </div>
        <Button variant="primary" onClick={handleGenerateReport} disabled={generating}>
          {generating ? 'Sedang Menganalisis...' : '✨ Buat Laporan Baru'}
        </Button>
      </div>

      <div className="space-y-6">
        {insights.length > 0 ? (
          insights.map((insight) => (
            <Card key={insight.id} className="p-8 bg-[var(--color-surface-soft)] border-[var(--color-hairline)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[var(--color-primary)]/10 to-transparent pointer-events-none"></div>
              
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/20 flex flex-shrink-0 items-center justify-center text-3xl">
                  💡
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-subtitle-md text-[var(--color-primary)]">Ringkasan Eksekutif</h3>
                    <span className="text-caption text-[var(--color-charcoal)]">
                      {new Date(insight.createdAt).toLocaleDateString('id-ID', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  
                  <div className="text-body-md text-[var(--color-ink)] leading-relaxed whitespace-pre-wrap">
                    {insight.content}
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="p-12 text-center text-[var(--color-charcoal)] border border-dashed border-[var(--color-hairline)] rounded-[24px]">
            Belum ada laporan AI yang dibuat. Silakan klik tombol "Buat Laporan Baru".
          </div>
        )}
      </div>
    </div>
  );
}
