import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "ShopHub - Store Dashboard",
    description: "ShopHub - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
