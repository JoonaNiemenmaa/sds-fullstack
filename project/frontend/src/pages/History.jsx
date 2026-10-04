import { Link, useNavigate } from "react-router";
import { useContext, useEffect, useState } from "react";

import AuthContext from "../AuthContext";
import constants from "../constants";
import Card from "../components/Card";

import "../history.css";

const History = () => {
    const navigate = useNavigate();
    const user = useContext(AuthContext);
    const [workouts, setWorkouts] = useState([]);

    useEffect(() => {
        if (!user) return;

        const fetchWorkouts = async () => {
            const url = `${constants.base_url}/api/workout`;
            try {
                const response = await fetch(url, {
                    credentials: "include",
                });
                const json = await response.json();
                setWorkouts(json);
            } catch (error) {
                console.error(error);
            }
        };

        fetchWorkouts();
    }, [user, navigate]);

    return (
        <>
            <h2 className="history-header">History</h2>
            <div className="workout-cards">
                {workouts.map((workout, index) => (
                    <Card key={index} workout={workout} />
                ))}
            </div>
        </>
    );
};

export default History;
