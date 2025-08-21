import { useEffect, useState } from "react";
import AppLayout from "@/components/ui/layout/appLayout";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "@/services/categoryService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    setCategories(await listCategories());
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function add() {
    if (!newName.trim()) return;
    await createCategory(newName.trim());
    setNewName("");
    await refresh();
  }

  async function rename(c, name) {
    if (!name.trim()) return;
    await updateCategory(c.id, name.trim());
    await refresh();
  }

  async function remove(c) {
    if (confirm(`Delete category "${c.name}"?`)) {
      await deleteCategory(c.id);
      await refresh();
    }
  }

  return (
    <AppLayout>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="New category"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <Button onClick={add}>Add</Button>
          </div>

          {loading ? (
            <div>Loading…</div>
          ) : (
            <div className="space-y-2">
              {categories.map((c) => (
                <div key={c.id} className="flex items-center gap-2">
                  <Input
                    defaultValue={c.name}
                    onBlur={(e) => rename(c, e.target.value)}
                    className="max-w-sm"
                  />
                  <Button variant="destructive" onClick={() => remove(c)}>
                    Delete
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AppLayout>
  );
}
