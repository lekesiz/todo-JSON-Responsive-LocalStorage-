import { APP_TITLE } from "@/const";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { CheckSquare } from "lucide-react";
import { useEffect, useState } from "react";

interface Priority {
  id: number;
  label: string;
  color: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  priority_id: number;
  date: string;
  status: "active" | "completed";
  created_at: string;
}

export default function Home() {
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Charger les priorités depuis le fichier JSON
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        setPriorities(data.priorities);
        
        // Initialiser le localStorage avec les données exemple si vide
        const storedTasks = localStorage.getItem("tasks");
        if (!storedTasks) {
          localStorage.setItem("tasks", JSON.stringify(data.tasks));
        }
        
        // Charger les tâches depuis le localStorage
        loadTasks();
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des données:", error);
      });
  }, [refreshKey]);

  const loadTasks = () => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  };

  const handleTasksUpdated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="container py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground p-2.5 rounded-lg">
              <CheckSquare className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{APP_TITLE}</h1>
              <p className="text-sm text-muted-foreground">
                Gérez vos tâches efficacement avec LocalStorage
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire d'ajout de tâche */}
          <div className="lg:col-span-1">
            <TaskForm priorities={priorities} onTaskAdded={handleTasksUpdated} />
          </div>

          {/* Liste des tâches */}
          <div className="lg:col-span-2">
            <TaskList
              tasks={tasks}
              priorities={priorities}
              onTasksUpdated={handleTasksUpdated}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              Application Front-End développée avec HTML, CSS, JavaScript et LocalStorage API
            </p>
            <p className="mt-1">
              Projet réalisé dans le cadre du cours de développement web - Université de Strasbourg
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
