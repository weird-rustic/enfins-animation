import { ViewTransition } from "react";

type PageTransitionProps = {
    children: React.ReactNode;
};

export default function PageTransition({
    children,
}: PageTransitionProps) {
    return (
        <ViewTransition
            enter="page-in"
            exit="page-out"
            default="none"
        >
            {children}
        </ViewTransition>
    );
}