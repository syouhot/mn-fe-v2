
import LeftRoute from '@/components/LeftRoute';
export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="w-full min-h-screen flex flew-row mt-[80px] border-t border-solid border-gray-400">
            <div className="min-h-screen flex-1 border-r border-solid border-gray-400">
                <LeftRoute/>
            </div>
            <div className="min-h-screen flex-6">
            {children}
            </div>
        </div>

    );
}