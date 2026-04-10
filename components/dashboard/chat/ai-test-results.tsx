// components/TestResults.tsx

import { Button } from "@/components/ui/button";
import { useDownloadTestReport } from "@/lib/hooks/useTestGenerator";

interface Summary {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
    durationMs: number;
}

export default function AiTestResults({ summary, runId }: { summary: Summary, runId: string }) {
    const duration = (summary.durationMs / 1000).toFixed(1);

    const { mutate: downloadReport, isPending } = useDownloadTestReport();

    const downloadTestReport = async () => {
        downloadReport(runId, {
            onSuccess: (blob: Blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'test-report.zip';
                a.click();
                URL.revokeObjectURL(url);
            },
        });

    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <div className="grid grid-cols-4 gap-3 mb-6">
                {[
                    { label: 'Total', value: summary.total },
                    { label: 'Passed', value: summary.passed, color: 'text-green-600' },
                    { label: 'Failed', value: summary.failed, color: 'text-red-600' },
                    { label: 'Duration', value: `${duration}s` },
                ].map(({ label, value, color }) => (
                    <div key={label} className="border rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">{label}</p>
                        <p className={`text-2xl font-medium ${color ?? ''}`}>{value}</p>
                    </div>
                ))}

                <Button variant="outline" className="col-span-4 mt-4 cursor-pointer" onClick={downloadTestReport}>{isPending ? 'Downloading....' : "Downlaod Test Report"}</Button>
            </div>
        </div>
    );
}