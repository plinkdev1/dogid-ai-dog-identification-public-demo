import { useMutation, useQuery } from "@/mock/dataClient";
import {
  Bell,
  Bone,
  Check,
  Dumbbell,
  HeartPulse,
  Plus,
  Scissors,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { api } from "@/generated/api";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT, type TKey } from "@/i18n";
import { cn, formatDate } from "@/lib/utils";

const categories = [
  { id: "health", label: "tasks.cat.health" as TKey, icon: HeartPulse },
  { id: "grooming", label: "tasks.cat.grooming" as TKey, icon: Scissors },
  { id: "food", label: "tasks.cat.food" as TKey, icon: Bone },
  { id: "exercise", label: "tasks.cat.exercise" as TKey, icon: Dumbbell },
  { id: "other", label: "tasks.cat.other" as TKey, icon: Sparkles },
] as const;

type Category = (typeof categories)[number]["id"];

export function TasksPage() {
  const t = useT();
  const tasks = useQuery(api.tasks.list);
  const dogs = useQuery(api.dogs.list);
  const create = useMutation(api.tasks.create);
  const toggle = useMutation(api.tasks.toggle);
  const remove = useMutation(api.tasks.remove);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "health" as Category,
    dogId: "",
    due: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await create({
      title: form.title,
      category: form.category,
      dogId: form.dogId ? (form.dogId as never) : undefined,
      dueAt: form.due ? new Date(form.due).getTime() : undefined,
    });
    setForm({ title: "", category: "health", dogId: "", due: "" });
    setAdding(false);
  };

  const dogName = (dogId?: string) => dogs?.find((d) => d._id === dogId)?.name ?? null;

  return (
    <div className="pb-10">
      <PageHeader
        title={t("tasks.title")}
        subtitle={t("tasks.subtitle")}
        action={
          <Button size="sm" onClick={() => setAdding(true)}>
            <Plus className="h-4 w-4" /> {t("common.add")}
          </Button>
        }
      />

      {tasks === undefined ? (
        <FullScreenLoader />
      ) : tasks.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={t("tasks.emptyTitle")}
          description={t("tasks.emptyDesc")}
          action={
            <Button onClick={() => setAdding(true)}>
              <Plus className="h-4 w-4" /> {t("tasks.addTask")}
            </Button>
          }
        />
      ) : (
        <div className="px-5 pt-4 space-y-2.5">
          {tasks.map((task) => {
            const category = categories.find((c) => c.id === task.category)!;
            const overdue =
              !task.completedAt && task.dueAt !== undefined && task.dueAt < Date.now();
            return (
              <Card
                key={task._id}
                className={cn("p-3.5 flex items-center gap-3", task.completedAt && "opacity-55")}
              >
                <button
                  type="button"
                  onClick={() => void toggle({ taskId: task._id })}
                  className={cn(
                    "h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 press",
                    task.completedAt ? "bg-primary border-primary text-white" : "border-border",
                  )}
                  aria-label={task.completedAt ? t("tasks.markUndone") : t("tasks.markDone")}
                >
                  {task.completedAt && <Check className="h-4 w-4" />}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={cn("font-semibold text-sm", task.completedAt && "line-through")}>
                    {task.title}
                  </p>
                  <p
                    className={cn(
                      "text-xs",
                      overdue ? "text-destructive font-semibold" : "text-muted-foreground",
                    )}
                  >
                    {[
                      t(category.label),
                      dogName(task.dogId),
                      task.dueAt
                        ? `${overdue ? t("tasks.overdue") : ""}${formatDate(task.dueAt)}`
                        : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <category.icon className="h-4.5 w-4.5 text-primary/70 shrink-0" />
                <button
                  type="button"
                  onClick={() => void remove({ taskId: task._id })}
                  className="p-1.5 text-muted-foreground/50 hover:text-destructive press"
                  aria-label={t("tasks.delete")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </Card>
            );
          })}
        </div>
      )}

      <Sheet open={adding} onClose={() => setAdding(false)} title={t("tasks.newTask")}>
        <form onSubmit={submit} className="space-y-4 pt-2">
          <Field label={t("tasks.what")}>
            <Input
              required
              placeholder={t("tasks.placeholder")}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              maxLength={80}
              autoFocus
            />
          </Field>
          <Field label={t("tasks.category")}>
            <div className="flex gap-2 flex-wrap">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setForm({ ...form, category: c.id })}
                  className={cn(
                    "flex items-center gap-1.5 h-9 px-3.5 rounded-full text-sm font-medium press",
                    form.category === c.id
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <c.icon className="h-3.5 w-3.5" /> {t(c.label)}
                </button>
              ))}
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("tasks.forDog")}>
              <select
                value={form.dogId}
                onChange={(e) => setForm({ ...form, dogId: e.target.value })}
                className="h-12 w-full rounded-xl border border-input bg-white px-3.5 text-[15px] focus:outline-2 focus:outline-ring/60"
              >
                <option value="">{t("tasks.wholePack")}</option>
                {dogs?.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("tasks.dueDate")}>
              <Input
                type="date"
                value={form.due}
                onChange={(e) => setForm({ ...form, due: e.target.value })}
              />
            </Field>
          </div>
          <Button size="lg" className="w-full">
            {t("tasks.add")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
