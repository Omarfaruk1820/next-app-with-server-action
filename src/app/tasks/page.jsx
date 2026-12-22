import { getTasks } from "../../lib/tasks.js";
import TasksCard from "../../components/TasksCard";
const TasksPage = async () => {
  const tasks = await getTasks();
  return (
    <div>
      <h1>Here show the tasks:{tasks.length}</h1>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
        {tasks.map((task) => (
          <TasksCard key={task.id} task={task}></TasksCard>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
