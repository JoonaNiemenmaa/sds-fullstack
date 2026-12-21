const AddTask = ({ addTask }) => {
  return (
    <form
      className="add-form"
      action={(formData) => {
        console.log(formData);
        const text = formData.get("text");
        const day = formData.get("day");
        const reminder = formData.get("reminder") !== null;

        addTask(text, day, reminder);
      }}
    >
      <div className="form-control">
        <label>Task</label>
        <input name="text" type="text" placeholder="Add task" />
      </div>
      <div className="form-control">
        <label>Day & Time</label>
        <input name="day" type="text" placeholder="Add day & time" />
      </div>
      <div className="form-control form-control-check">
        <label>Set Reminder</label>
        <input name="reminder" type="checkbox" />
      </div>
      <input className="btn btn-block" type="submit" value="Save Task" />
    </form>
  );
};

export default AddTask;
