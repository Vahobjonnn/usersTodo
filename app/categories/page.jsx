"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2, ImageIcon, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { getCatalog, saveCategory, deleteItem } from "../actions";

export default function Categories() {
  const [catalog, setCatalog] = useState(null);
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState("");
  const [selected, setSelected] = useState(null);
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getCatalog().then(setCatalog);
  }, []);

  const categories = catalog?.categories?.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase())
  ) ?? [];

  function openDialog(mode, category = null) {
    setSelected(category);
    setImage(category?.image ?? "");
    setMessage("");
    setDialog(mode);
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const result = dialog === "delete"
      ? await deleteItem("categories", selected.id)
      : await saveCategory(selected?.id, { name: form.get("name").trim(), image: image.trim() });
    if (result.error) {
      setMessage(result.error.message);
    } else {
      setCatalog(await getCatalog());
      setDialog("");
      setSearch("");
    }
    setBusy(false);
  }

  return (
    <>
      <div className="page-heading">
        <h1>Категории <span className="count">{catalog && categories.length}</span></h1>
        <button className="btn primary" onClick={() => openDialog("add")}>
          <Plus size={17} />Добавить<span className="hidden sm:inline">категорию</span>
        </button>
      </div>
      <div className="category-search"><label className="search">
        <Search size={17} />
        <input type="search" value={search} aria-label="Поиск категорий" placeholder="Поиск категорий"
          onChange={(e) => setSearch(e.target.value)} />
      </label></div>

      {!catalog && <p className="empty">Загрузка категорий…</p>}
      {catalog?.error && <p role="alert" className="notice">{catalog.error.message}</p>}
      {catalog?.categories && !categories.length && <p className="empty">Категории не найдены</p>}
      <div className="category-grid">
        {categories.map((category, index) => {
          const count = catalog.products.filter((p) => p.categoryId === category.id).length;
          const href = `/products?categoryId=${category.id}`;
          return (
            <article className="panel category-card" key={category.id}>
              <Link className="category-image" href={href}>
                <Image loading={index < 4 ? "eager" : "lazy"} src={category.image} alt={category.name} width={280} height={280} unoptimized />
              </Link>
              <div className="flex items-center justify-between gap-2 p-4">
                <Link className="min-w-0" href={href}>
                  <h2 className="flex items-center gap-1.5 text-[16px] wrap-anywhere">{category.name}<ArrowUpRight size={15} /></h2>
                  <p className="mt-1 text-xs text-muted-foreground">Товаров · {count}</p>
                </Link>
                <div className="flex">
                  <button className="icon-button" aria-label="Редактировать" onClick={() => openDialog("edit", category)}><Pencil size={16} /></button>
                  <button className="icon-button" aria-label="Удалить" onClick={() => openDialog("delete", category)}><Trash2 size={16} /></button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Dialog open={!!dialog} onOpenChange={(open) => { if (!open && !busy) setDialog(""); }}>
        <DialogContent>
          <DialogTitle>{dialog === "delete" ? "Удалить категорию?" : selected ? "Изменить категорию" : "Добавить категорию"}</DialogTitle>
          <form className="grid gap-4" onSubmit={submit}>
            {dialog === "delete" ? (
              <DialogDescription>Категория «{selected.name}» будет удалена из каталога.</DialogDescription>
            ) : (
              <>
                <label className="field-label">Название
                  <input className="field" name="name" required defaultValue={selected?.name} placeholder="Например, жилеты" />
                </label>
                <div className="flex items-center gap-3">
                  {/^https?:\/\/[^/\s]+|^\/images\/\S+/i.test(image)
                    ? <Image unoptimized className="preview" src={image} width={68} height={68} alt="Превью" />
                    : <div className="preview grid place-items-center"><ImageIcon size={21} /></div>}
                  <label className="field-label flex-1">Ссылка на фото
                    <input className="field" required value={image} placeholder="https://…" onChange={(e) => setImage(e.target.value.trim())} />
                  </label>
                </div>
              </>
            )}
            {message && <p className="notice" role="alert">{message}</p>}
            <div className="form-actions">
              <button className="btn" type="button" disabled={busy} onClick={() => setDialog("")}>Отмена</button>
              <button className={dialog === "delete" ? "btn danger" : "btn primary"} type="submit" disabled={busy}>
                {dialog === "delete" ? "Удалить" : "Сохранить"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
