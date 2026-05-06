import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "ShopHub - Admin",
    description: "ShopHub - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
