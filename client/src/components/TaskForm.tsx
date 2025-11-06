import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Priority {
  id: number;
  label: string;
  color: string;
}

interface TaskFormProps {
  priorities: Priority[];
  onTaskAdded: () => void;
}

export default function TaskForm({ priorities, onTaskAdded }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priorityId, setPriorityId] = useState<string>("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Le titre est obligatoire");
      return;
    }

    if (!priorityId) {
      toast.error("Veuillez sélectionner une priorité");
      return;
    }

    if (!date) {
      toast.error("La date est obligatoire");
      return;
    }

    // Lecture du localStorage
    const storedTasks = localStorage.getItem("tasks");
    const tasks = storedTasks ? JSON.parse(storedTasks) : [];

    // Génération de l'ID (auto-increment)
    const newId = tasks.length > 0 ? Math.max(...tasks.map((t: any) => t.id)) + 1 : 1;

    // Création de la nouvelle tâche
    const newTask = {
      id: newId,
      title: title.trim(),
      description: description.trim(),
      priority_id: parseInt(priorityId),
      date,
      status: "active",
      created_at: new Date().toISOString(),
    };

    // Ajout de la tâche au tableau
    tasks.push(newTask);

    // Sauvegarde dans le localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Réinitialisation du formulaire
    setTitle("");
    setDescription("");
    setPriorityId("");
    setDate("");

    toast.success("Tâche ajoutée avec succès !");
    onTaskAdded();
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Nouvelle Tâche</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Titre *</Label>
          <Input
            id="title"
            type="text"
            placeholder="Entrez le titre de la tâche"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Décrivez la tâche (optionnel)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="priority">Priorité *</Label>
            <Select value={priorityId} onValueChange={setPriorityId} required>
              <SelectTrigger id="priority">
                <SelectValue placeholder="Sélectionnez une priorité" />
              </SelectTrigger>
              <SelectContent>
                {priorities.map((priority) => (
                  <SelectItem key={priority.id} value={priority.id.toString()}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: priority.color }}
                      />
                      {priority.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date d'échéance *</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg">
          <Plus className="mr-2 h-5 w-5" />
          Ajouter la tâche
        </Button>
      </form>
    </Card>
  );
}
