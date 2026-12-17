import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useState, useEffect } from "react";
import ExercisesDropdown from "../components/Dropdown";
import constants from "../constants";

import "./stats.css";

const Stats = () => {
  const [exercises, setExercises] = useState([]);
  const [exercise, setExercise] = useState("");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchExercises = async () => {
      const response = await fetch(`${constants.base_url}/api/exercise/`, {
        credentials: "include",
      });

      if (!response.ok) return;

      const json = await response.json();

      setExercises(json);
      setExercise(json[0] ?? "");
    };

    fetchExercises();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      const response = await fetch(
        `${constants.base_url}/api/stats/${exercise}`,
        {
          credentials: "include",
        },
      );

      if (!response.ok) return;

      const json = await response.json();

      setStats(json);
    };

    if (exercise) fetchStats();
  }, [exercise]);

  return (
    <div>
      <ExercisesDropdown
        choices={exercises}
        currentChoice={exercise}
        setChoice={setExercise}
      />
      {stats?.totalReps > 0 ? (
        <>
          <p className="stats-paragraph">{`Most reps: ${stats.mostReps} Total reps: ${stats.totalReps}`}</p>
          <p className="stats-paragraph">Most reps per day</p>
          <LineChart
            style={{
              width: "100%",
              aspectRatio: 1.618,
              maxWidth: 600,
            }}
            responsive
            data={stats.mostRepsChartData.map((data) => {
              const date = new Date(data.date);
              return {
                ...data,
                date: `${date.getDate()}.${date.getMonth()}`,
              };
            })}
            margin={{
              top: 8,
              bottom: 8,
              right: 16,
              left: 8,
            }}
          >
            <CartesianGrid strokeDasharray={[3, 3]} />
            <Tooltip />
            <Line dataKey="mostReps" />
            <YAxis width={30} dataKey="mostReps" />
            <XAxis dataKey="date" />
          </LineChart>
          <p className="stats-paragraph">Total reps per day</p>
          <LineChart
            style={{ width: "100%", aspectRatio: 1.618, maxWidth: 600 }}
            responsive
            data={stats.totalRepsChartData.map((data) => {
              const date = new Date(data.date);
              return {
                ...data,
                date: `${date.getDate()}.${date.getMonth()}`,
              };
            })}
            margin={{
              top: 8,
              bottom: 8,
              right: 16,
              left: 8,
            }}
          >
            <CartesianGrid strokeDasharray={[3, 3]} />
            <Tooltip />
            <Line dataKey="totalReps" />
            <YAxis width={30} dataKey="totalReps" />
            <XAxis dataKey="date" />
          </LineChart>
        </>
      ) : (
        <p>No workout data</p>
      )}
    </div>
  );
};

export default Stats;
