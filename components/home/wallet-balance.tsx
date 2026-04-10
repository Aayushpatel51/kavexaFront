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

export default function WalletBalance() {
    const { data, isLoading, isError } = useTestGenerator();
    
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Wallet Balance</CardTitle>
                <CardDescription>Stay on top of your usage and keep your scans running without interruption.</CardDescription>
            </CardHeader>
            <CardContent>
                <div>
                    <h1 className="text-2xl">
                        {isLoading ? <Skeleton className="h-8 w-12"/> : "$ 4.82" }
                    </h1>
                    <p className="text-muted-foreground">Available</p>
                </div>
            </CardContent>
        </Card>
    )
}