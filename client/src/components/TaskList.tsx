import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Check, Edit, Trash2, X, Calendar, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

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

interface TaskListProps {
  tasks: Task[];
  priorities: Priority[];
  onTasksUpdated: () => void;
}

export default function TaskList({ tasks, priorities, onTasksUpdated }: TaskListProps) {
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [sortBy, setSortBy] = useState<"date" | "priority">("date");
  const [deleteTaskId, setDeleteTaskId] = useState<number | null>(null);

  const getPriority = (priorityId: number) => {
    return priorities.find((p) => p.id === priorityId);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    } else {
      return a.priority_id - b.priority_id;
    }
  });

  const toggleTaskStatus = (taskId: number) => {
    const storedTasks = localStorage.getItem("tasks");
    if (!storedTasks) return;

    const allTasks = JSON.parse(storedTasks);
    const updatedTasks = allTasks.map((task: Task) => {
      if (task.id === taskId) {
        const newStatus = task.status === "active" ? "completed" : "active";
        return { ...task, status: newStatus };
      }
      return task;
    });

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    toast.success(
      updatedTasks.find((t: Task) => t.id === taskId).status === "completed"
        ? "Tâche marquée comme terminée"
        : "Tâche marquée comme active"
    );
    onTasksUpdated();
  };

  const deleteTask = (taskId: number) => {
    const storedTasks = localStorage.getItem("tasks");
    if (!storedTasks) return;

    const allTasks = JSON.parse(storedTasks);
    const updatedTasks = allTasks.filter((task: Task) => task.id !== taskId);

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    toast.success("Tâche supprimée");
    setDeleteTaskId(null);
    onTasksUpdated();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const isOverdue = (dateString: string, status: string) => {
    if (status === "completed") return false;
    const taskDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return taskDate < today;
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-foreground">Mes Tâches</h2>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Select value={filter} onValueChange={(v: any) => setFilter(v)}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes ({tasks.length})</SelectItem>
                <SelectItem value="active">
                  Actives ({tasks.filter((t) => t.status === "active").length})
                </SelectItem>
                <SelectItem value="completed">
                  Terminées ({tasks.filter((t) => t.status === "completed").length})
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Trier par date</SelectItem>
                <SelectItem value="priority">Trier par priorité</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {sortedTasks.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-lg">
              {filter === "all"
                ? "Aucune tâche pour le moment"
                : filter === "active"
                ? "Aucune tâche active"
                : "Aucune tâche terminée"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedTasks.map((task) => {
              const priority = getPriority(task.priority_id);
              const overdue = isOverdue(task.date, task.status);

              return (
                <Card
                  key={task.id}
                  className={`p-4 transition-all hover:shadow-md ${
                    task.status === "completed" ? "opacity-60" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className={`flex-shrink-0 mt-1 ${
                        task.status === "completed"
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : ""
                      }`}
                      onClick={() => toggleTaskStatus(task.id)}
                    >
                      {task.status === "completed" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <div className="h-4 w-4" />
                      )}
                    </Button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3
                          className={`font-semibold text-lg ${
                            task.status === "completed" ? "line-through text-muted-foreground" : ""
                          }`}
                        >
                          {task.title}
                        </h3>
                        <div className="flex gap-2 flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setDeleteTaskId(task.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {task.description && (
                        <p className="text-muted-foreground mb-3">{task.description}</p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        {priority && (
                          <Badge
                            variant="secondary"
                            className="flex items-center gap-1.5"
                            style={{
                              backgroundColor: `${priority.color}20`,
                              color: priority.color,
                              borderColor: priority.color,
                            }}
                          >
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: priority.color }}
                            />
                            {priority.label}
                          </Badge>
                        )}

                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span className={overdue ? "text-destructive font-medium" : ""}>
                            {formatDate(task.date)}
                            {overdue && " (En retard)"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </Card>

      <AlertDialog open={deleteTaskId !== null} onOpenChange={() => setDeleteTaskId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer la tâche ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. La tâche sera définitivement supprimée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTaskId && deleteTask(deleteTaskId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
