import { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import AuthContext from "../AuthContext";
import constants from "../constants";

const CheckLogin = ({ setUser }) => {
  const navigate = useNavigate();
  const user = useContext(AuthContext);

  useEffect(() => {
    if (user) return;

    const fetchUser = async () => {
      try {
        console.log("setting user");
        const url = `${constants.base_url}/api/auth/user`;

        const response = await fetch(url, {
          credentials: "include",
        });

        if (!response.ok) return null;

        const user = await response.json();

        setUser(user);

        return user;
      } catch (error) {
        console.error(error);
        return null;
      }
    };
    fetchUser().then((user) => {
      if (!user) navigate("/login");
    });
  }, [navigate, user, setUser]);

  if (!user) return null;
  return <Outlet />;
};

export default CheckLogin;
