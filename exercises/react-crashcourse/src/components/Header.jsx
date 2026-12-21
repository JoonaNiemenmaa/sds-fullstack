import Button from "./Button";

const Header = ({ title = "Task Tracker", toggleShowAddTask, showAddTask }) => {
  return (
    <header className="header">
      <h1>{title}</h1>
      <Button
        onClick={toggleShowAddTask}
        color={showAddTask ? "green" : "red"}
        text={showAddTask ? "Add" : "Close"}
      ></Button>
    </header>
  );
};

export default Header;
