"use client";

import { useEffect, useState } from "react";
import {
  Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);

  async function getUsers() {
    const response = await fetch("/api/users");
    return response.json();
  }

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  async function addUser(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const user = {
      name: form.get("name"),
      age: Number(form.get("age")),
      status: form.has("status"),
    };

    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    setUsers(await getUsers());
    setOpen(false);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
      <div className="mb-5 flex items-center justify-between gap-2">
        <h1 className="text-xl font-semibold sm:text-2xl">Пользователи</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="cursor-pointer rounded bg-primary px-4 py-2 text-sm text-white">
            Добавить
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Новый пользователь</DialogTitle>
            </DialogHeader>
            <form onSubmit={addUser} className="grid gap-4 text-sm">
              <label className="grid gap-1">
                Имя
                <input name="name" required pattern=".*\S.*" className="rounded border px-3 py-2" />
              </label>
              <label className="grid gap-1">
                Возраст
                <input name="age" type="number" min="0" required className="rounded border px-3 py-2" />
              </label>
              <label className="flex items-center gap-2">
                <input name="status" type="checkbox" defaultChecked className="size-4 accent-primary" />
                Активен
              </label>
              <div className="flex justify-end gap-3">
                <DialogClose type="button" className="cursor-pointer rounded border px-4 py-2">
                  Отмена
                </DialogClose>
                <button className="cursor-pointer rounded bg-primary px-4 py-2 text-white">
                  Сохранить
                </button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Table aria-label="Пользователи">
        <TableHeader>
          <TableRow>
            <TableHead className="hidden sm:table-cell">ID</TableHead>
            <TableHead>Имя</TableHead>
            <TableHead>Возраст</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead className="hidden md:table-cell">Дата создания</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="hidden sm:table-cell">{user.id}</TableCell>
              <TableCell className="wrap-anywhere">
                <Dialog>
                  <DialogTrigger className="cursor-pointer text-left underline underline-offset-4 hover:text-primary">
                    {user.name}
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader className="pr-8">
                      <DialogTitle className="wrap-anywhere">{user.name}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-2 text-sm">
                      <p>ID {user.id}</p>
                      <p>Возраст — {user.age}</p>
                      <p>Статус — {user.status ? "Активен" : "Неактивен"}</p>
                      <p>Дата создания — {new Date(user.createdAt).toLocaleString("ru-RU")}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </TableCell>
              <TableCell>{user.age}</TableCell>
              <TableCell className={user.status ? "text-primary" : "text-zinc-500"}>
                {user.status ? "Активен" : "Неактивен"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {new Date(user.createdAt).toLocaleDateString("ru-RU")}
              </TableCell>
            </TableRow>
          ))}
          {users.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center">Пользователей пока нет.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
