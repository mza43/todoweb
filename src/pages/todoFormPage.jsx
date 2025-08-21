import { useEffect, useState } from "react";
import AppLayout from "@/components/ui/layout/appLayout";
import { useNavigate, useParams } from "react-router-dom";
import {
  createTodo,
  getTodo,
  updateTodo,
  deleteTodo,
} from "@/services/todoService";
import { listCategories } from "@/services/categoryService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function TodoFormPage() {
  const params = useParams();
  const isEdit = Boolean(params.id);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [dueDate, setDueDate] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const cats = await listCategories();
      setCategories(cats);
      if (isEdit) {
        const todo = await getTodo(Number(params.id));
        setTitle(todo.title);
        setDescription(todo.description ?? "");
        setStatus(todo.status);
        setDueDate(todo.dueDate ?? "");
        setSelectedIds(todo.categories?.map((c) => c.id) ?? []);
      }
      setLoading(false);
    })();
  }, [isEdit, params.id]);

  function toggleCat(id, checked) {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id)
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      title,
      description,
      status,
      dueDate: dueDate || null,
      categoryIds: selectedIds,
    };
    if (isEdit) await updateTodo(Number(params.id), payload);
    else await createTodo(payload);
    navigate("/dashboard");
  }

  async function handleDelete() {
    if (!isEdit) return;
    if (confirm("Delete this todo?")) {
      await deleteTodo(Number(params.id));
      navigate("/dashboard");
    }
  }

  if (loading)
    return (
      <AppLayout>
        <div>Loading…</div>
      </AppLayout>
    );

  return (
    <AppLayout>
      <Card className="max-w-2xl">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>{isEdit ? "Edit Todo" : "New Todo"}</CardTitle>
          {isEdit && (
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">pending</SelectItem>
                  <SelectItem value="completed">completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label htmlFor="due">Due date</Label>
              <Input
                id="due"
                type="date"
                value={dueDate ?? ""}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Categories</Label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((c) => {
                  const checked = selectedIds.includes(c.id);
                  return (
                    <label
                      key={c.id}
                      className="flex items-center gap-2 rounded border p-2"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(v) => toggleCat(c.id, Boolean(v))}
                      />
                      <span>{c.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <Button type="submit">
              {isEdit ? "Save Changes" : "Create Todo"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
