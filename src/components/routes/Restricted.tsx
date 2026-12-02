import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { selectIsLogged } from "../../redux/user/userSelectors";

type RestrictedRoutesProps = {
    children: ReactNode;
};

export const RestrictedRoutes = ({ children }: RestrictedRoutesProps) => {
    const loggedin = useSelector(selectIsLogged);
    console.log(loggedin);
    if (loggedin) {
        return <Navigate to="/dashboard" replace />;
    }
    return children;
};
