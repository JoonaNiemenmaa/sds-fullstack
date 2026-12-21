import Task from "./Task";

const Tasks = ({ tasks = [], deleteTask, toggleReminder }) => {
  return (
    <>
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleReminder={toggleReminder}
          />
        ))
      ) : (
        <div>No tasks</div>
      )}
    </>
  );
};

export default Tasks;
