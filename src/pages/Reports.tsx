import React, { useEffect, useState } from 'react';
import { reportApi } from '../services/reportApi';
import { Report } from '../types';
import { useToast } from '../hooks/useToast';
import { FileText, Download, Calendar, Filter, Sparkles, FileSpreadsheet, CheckCircle2 } from 'lucide-react';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { jsPDF } from 'jspdf';

export const Reports: React.FC = () => {
  const { addToast } = useToast();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [category, setCategory] = useState<string>('Energy Consumption');
  const [dateRange, setDateRange] = useState<string>('2026-08-01 to 2026-08-20');
  const [format, setFormat] = useState<'CSV' | 'PDF'>('PDF');

  useEffect(() => {
    reportApi.getReports()
      .then((res) => setReports(res))
      .finally(() => setIsLoading(false));
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      const newReport = await reportApi.generateReport(category, dateRange, format);
      setReports((prev) => [newReport, ...prev]);
      addToast('success', 'Report Generated', `Created ${newReport.title}`);
    } catch {
      addToast('error', 'Generation Failed', 'Could not generate report.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (rep: Report) => {
    try {
      const filename = `${rep.id}_${rep.category.replace(/\s+/g, '_')}`;

      if (rep.format === 'PDF') {
        // Create actual PDF document using jsPDF
        const doc = new jsPDF();
        
        // Header styling
        doc.setFillColor(15, 23, 42); // slate-900
        doc.rect(0, 0, 210, 40, 'F');
        
        doc.setTextColor(56, 189, 248); // cyan-400
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text('AI SMART GRID INTELLIGENCE PLATFORM', 14, 22);

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Autonomous Operational & Performance Report', 14, 30);

        // Metadata Box
        doc.setTextColor(30, 41, 59);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(rep.title, 14, 55);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(`Report ID:`, 14, 67);
        doc.setFont('helvetica', 'normal');
        doc.text(rep.id, 45, 67);

        doc.setFont('helvetica', 'bold');
        doc.text(`Category:`, 14, 75);
        doc.setFont('helvetica', 'normal');
        doc.text(rep.category, 45, 75);

        doc.setFont('helvetica', 'bold');
        doc.text(`Date Window:`, 14, 83);
        doc.setFont('helvetica', 'normal');
        doc.text(rep.dateRange, 45, 83);

        doc.setFont('helvetica', 'bold');
        doc.text(`Generated At:`, 14, 91);
        doc.setFont('helvetica', 'normal');
        doc.text(rep.generatedAt, 45, 91);

        // Divider
        doc.setDrawColor(203, 213, 225);
        doc.line(14, 98, 196, 98);

        // Summary Section
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(15, 23, 42);
        doc.text('Executive Summary', 14, 110);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(51, 65, 85);
        const splitText = doc.splitTextToSize(rep.summary, 180);
        doc.text(splitText, 14, 118);

        // Telemetry Metrics Table Demo
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(15, 23, 42);
        doc.text('Grid Analytical Telemetry Sample', 14, 145);

        doc.setFillColor(241, 245, 249);
        doc.rect(14, 150, 182, 10, 'F');
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(71, 85, 105);
        doc.text('METRIC PARAMETER', 18, 156.5);
        doc.text('RECORDED VALUE', 90, 156.5);
        doc.text('STATUS', 150, 156.5);

        const sampleRows = [
          { name: 'Grid Capacity Utilization', val: '67.4%', status: 'Nominal' },
          { name: 'Peak Load Demand', val: '985.4 MW', status: 'Stable' },
          { name: 'Renewable Generation Share', val: '38.4%', status: 'Optimal' },
          { name: 'Transformer Thermal Index', val: '78.4 °C', status: 'Warning' },
          { name: 'Bus Frequency Stability', val: '49.98 Hz', status: 'Healthy' },
        ];

        let y = 168;
        sampleRows.forEach((row) => {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(30, 41, 59);
          doc.text(row.name, 18, y);
          doc.text(row.val, 90, y);
          doc.text(row.status, 150, y);
          doc.setDrawColor(241, 245, 249);
          doc.line(14, y + 3, 196, y + 3);
          y += 10;
        });

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text('Confidential - AI Smart Grid SaaS System Auto-Generated Report', 14, 280);

        doc.save(`${filename}.pdf`);
      } else {
        // Generate formatted CSV file
        const csvRows = [
          ['AI SMART GRID INTELLIGENCE PLATFORM REPORT'],
          ['Report ID', rep.id],
          ['Title', rep.title],
          ['Category', rep.category],
          ['Date Range', rep.dateRange],
          ['Generated At', rep.generatedAt],
          ['Format', rep.format],
          ['Total Metrics Count', rep.metricsCount],
          [''],
          ['EXECUTIVE SUMMARY'],
          [`"${rep.summary.replace(/"/g, '""')}"`],
          [''],
          ['SAMPLE METRICS DATA'],
          ['Metric Parameter', 'Recorded Value', 'Status'],
          ['Grid Capacity Utilization', '67.4%', 'Nominal'],
          ['Peak Load Demand', '985.4 MW', 'Stable'],
          ['Renewable Generation Share', '38.4%', 'Optimal'],
          ['Transformer Thermal Index', '78.4 C', 'Warning'],
          ['Bus Frequency Stability', '49.98 Hz', 'Healthy'],
        ];

        const csvString = csvRows.map((row) => row.join(',')).join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }

      addToast('success', 'Download Complete', `Successfully exported ${rep.title} as ${rep.format}`);
    } catch (err: any) {
      console.error('Download error:', err);
      addToast('error', 'Download Failed', 'An error occurred while downloading the report.');
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Title Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight flex items-center gap-3">
          <FileText className="w-8 h-8 text-cyan-400" />
          Smart Grid Performance & Compliance Reports
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Generate, audit, and export grid analytics in CSV or formatted PDF document structures
        </p>
      </div>

      {/* Report Generator Form */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          Generate New Analytics Report
        </h3>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Report Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Energy Consumption">Energy Consumption</option>
              <option value="Load">Load Forecasting</option>
              <option value="Fault">Fault & Predictive Maintenance</option>
              <option value="Alerts">Alerts & Warning History</option>
              <option value="AI Predictions">AI Predictions Audit</option>
              <option value="Renewable Energy">Renewable Generation</option>
              <option value="Weather Impact">Weather Impact Analysis</option>
              <option value="Grid Health">Grid Health & Reliability</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Date Window</label>
            <input
              type="text"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1.5">Export Format</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as 'CSV' | 'PDF')}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="PDF">Formatted PDF Document (.pdf)</option>
              <option value="CSV">Raw CSV Data Matrix (.csv)</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-colors disabled:opacity-50"
            >
              <FileSpreadsheet className="w-4 h-4" /> {isGenerating ? 'Generating...' : 'Generate & Export'}
            </button>
          </div>
        </form>
      </div>

      {/* Existing Reports List */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white">Generated Reports Archive</h3>

        {isLoading ? (
          <SkeletonTable />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 shadow-lg"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-cyan-400 font-bold text-xs">{rep.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">
                      {rep.format}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-base leading-snug">{rep.title}</h4>
                  <p className="text-slate-300 text-xs">{rep.summary}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
                  <span>Generated: {rep.generatedAt}</span>
                  <button
                    onClick={() => handleDownload(rep)}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300 font-bold rounded-xl border border-slate-700 transition-colors"
                  >
                    <Download className="w-4 h-4" /> Download {rep.format}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
