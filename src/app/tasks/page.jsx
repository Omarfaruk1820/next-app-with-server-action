import { getTasks } from "../../lib/tasks.js";
import TasksCard from "../../components/TasksCard";
import  AddTask from "../../components/AddTask"
import {createATask} from "../../lib/actions.js"
const TasksPage = async () => {
  const tasks = await getTasks();
  return (
    <div>
      <h1>Here show the tasks:{tasks.length}</h1>
      <AddTask createATask={createATask}></AddTask>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-3 gap-10">
        {tasks.map((task) => (
          <TasksCard key={task.id} task={task}></TasksCard>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
