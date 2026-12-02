import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { selectIsLogged } from "../../redux/user/userSelectors";

type PrivateRoutesProps = {
    children: ReactNode;
};

export const PrivateRoutes = ({ children }: PrivateRoutesProps) => {
    const loggedin = useSelector(selectIsLogged);
    console.log(loggedin);
    if (!loggedin) {
        return <Navigate to={`/`} replace />;
    }
    return children;
};
