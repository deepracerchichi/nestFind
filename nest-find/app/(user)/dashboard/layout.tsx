import DashboardTabs from "@/components/DashboardTabs";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col">
            <div className="bg-background pt-20 sm:pt-24 px-4 sm:px-8 lg:px-14 pb-4 sm:pb-8">
                <div className="max-w-6xl mx-auto">
                    <DashboardTabs />
                </div>
            </div>
            <div className="bg-foreground flex-1 px-4 sm:px-8 lg:px-14 pt-6 sm:pt-8 pb-16">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </div>
        </div>
    );
}
