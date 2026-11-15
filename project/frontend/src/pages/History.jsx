import { useNavigate } from "react-router";
import { useContext, useEffect, useState } from "react";

import AuthContext from "../AuthContext";
import constants from "../constants";
import WorkoutCard from "../components/Card";
import WorkoutView from "../components/WorkoutView";

import "./history.css";

const History = () => {
  const navigate = useNavigate();
  const user = useContext(AuthContext);
  const [selected, setSelected] = useState(null);
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const fetchWorkouts = async () => {
      const url = `${constants.base_url}/api/workout`;
      try {
        const response = await fetch(url, {
          credentials: "include",
        });
        const json = await response.json();
        json.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setWorkouts(json);

        if (json[0] && !selected) setSelected(json[0]);

        return workouts;
      } catch (error) {
        console.error(error);
      }
    };

    fetchWorkouts();
  }, [user, navigate]);

  return (
    <>
      <div className="history-content">
        <div className="history">
          <h2 className="history-header">History</h2>
          <div className="workout-cards">
            {workouts.map((workout, index) => (
              <WorkoutCard
                key={index}
                workout={workout}
                setWorkout={setSelected}
                selected={selected === workout}
              />
            ))}
          </div>
        </div>
        <div className="workout-view">
          <WorkoutView workout={selected} />
        </div>
      </div>
    </>
  );
};

export default History;
