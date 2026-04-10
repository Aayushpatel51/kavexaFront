'use client';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton";
import { useTestGenerator } from "@/lib/hooks/useTestGenerator";

export default function AccountSummary() {
    const { data, isLoading, isError } = useTestGenerator();

    // Fallback data if API fails
    const summaryData = data ?? { failedTest: 0, passedTest: 0, skipped: 0, totalTest: 0 };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Account Summary</CardTitle>
                <CardDescription>Your codebase is actively monitored by Kavexa.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex space-x-6">
                    <div>
                        <h1 className="text-2xl">
                            {isLoading ? <Skeleton className="h-8 w-12" /> : summaryData.totalTest}
                        </h1>
                        <p className="text-muted-foreground">Total Tested</p>
                    </div>
                    <div>
                        <h1 className="text-2xl">
                            {isLoading ? <Skeleton className="h-8 w-12" /> : summaryData.passedTest}
                        </h1>
                        <p className="text-muted-foreground">Total Passed</p>
                    </div>
                    <div>
                        <h1 className="text-2xl">
                            {isLoading ? <Skeleton className="h-8 w-12" /> : summaryData.failedTest}
                        </h1>
                        <p className="text-muted-foreground">Total Failed</p>
                    </div>
                    <div>
                        <h1 className="text-2xl">
                            {isLoading ? <Skeleton className="h-8 w-12" /> : summaryData.skipped}
                        </h1>
                        <p className="text-muted-foreground">Total Skipped</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}