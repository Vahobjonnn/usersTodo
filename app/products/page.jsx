"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Plus, Search, Eye, Pencil, Trash2, SlidersHorizontal, ImageIcon, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { getCatalog, saveProduct, deleteItem } from "../actions";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const genders = ["Мужской", "Женский", "Унисекс"];
const colors = {
  Black: ["Чёрный", "#27272a"], White: ["Белый", "#fff"],
  Red: ["Красный", "#be3745"], Blue: ["Синий", "#4b6f9e"],
  Green: ["Зелёный", "#357350"], Gray: ["Серый", "#a1a1aa"],
  Beige: ["Бежевый", "#e5d4b7"], Brown: ["Коричневый", "#875641"],
};

function quantity(product) {
  return product.variants.reduce((sum, v) => sum + v.quantity, 0);
}

export default function Products() {
  const params = useSearchParams();
  const [catalog, setCatalog] = useState(null);
  const [revision, setRevision] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [dialog, setDialog] = useState("");
  const [selected, setSelected] = useState(null);
  const [variants, setVariants] = useState([]);
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const filters = {};
  for (const name of ["q", "categoryId", "size", "color", "gender", "status", "stock", "limit"]) {
    if (params.get(name)) filters[name] = params.get(name);
  }
  const query = new URLSearchParams(filters).toString();
  const categories = catalog?.categories ?? [];
  const products = catalog?.products?.slice().reverse() ?? [];
  const currentCategory = categories.find((c) => c.id === Number(filters.categoryId));

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const data = await getCatalog(Object.fromEntries(new URLSearchParams(query)));
      if (!cancelled) setCatalog(data);
    }, query.includes("q=") ? 200 : 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, revision]);

  function changeFilter(name, value) {
    const search = new URLSearchParams(query);
    if (value) search.set(name, value);
    else search.delete(name);
    window.history.replaceState(null, "", "/products?" + search);
  }

  function openDialog(mode, product = null) {
    setSelected(product);
    setVariants(product?.variants ?? [{ size: "M", color: "Black", quantity: 1 }]);
    setImage(product?.image ?? "");
    setMessage("");
    setDialog(mode);
  }

  // Кнопки на главной ведут сразу к форме или карточке товара.
  const requestedId = params.get("id");
  const create = params.get("new");
  useEffect(() => {
    if (!catalog?.products || (!create && !requestedId)) return;
    const product = catalog.products.find((p) => p.id === Number(requestedId));
    const timer = setTimeout(() => {
      if (create) openDialog("add");
      else if (product) openDialog("view", product);
      else setMessage("Товар не найден");
      window.history.replaceState(null, "", "/products");
    }, 0);
    return () => clearTimeout(timer);
  }, [catalog, create, requestedId]);

  function changeVariant(index, key, value) {
    setVariants(variants.map((v, i) => i === index ? { ...v, [key]: value } : v));
  }

  function addVariant() {
    for (const color of Object.keys(colors)) {
      for (const size of sizes) {
        if (!variants.some((v) => v.size === size && v.color === color)) {
          setVariants([...variants, { size, color, quantity: 1 }]);
          return;
        }
      }
    }
  }

  async function updateProduct(operation) {
    setBusy(true);
    setMessage("");
    const result = await operation;
    setBusy(false);
    if (result.error) {
      setMessage(result.error.message);
      return;
    }
    if (dialog === "add") window.history.replaceState(null, "", "/products");
    setDialog("");
    setRevision((value) => value + 1);
  }

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = {
      name: form.get("name").trim(),
      description: form.get("description").trim(),
      image: image.trim(),
      categoryId: Number(form.get("categoryId")),
      price: Number(form.get("price")),
      gender: form.get("gender"),
      status: form.has("status"),
      variants: variants.map((v) => ({ ...v, quantity: Number(v.quantity) })),
    };
    updateProduct(saveProduct(selected?.id, product));
  }

  const filterFields = [
    ["size", "Размер", sizes.map((s) => [s, s])],
    ["color", "Цвет", Object.entries(colors).map(([key, value]) => [key, value[0]])],
    ["gender", "Пол", genders.map((g) => [g, g])],
    ["status", "Статус", [["true", "Активен"], ["false", "Скрыт"]]],
    ["stock", "Наличие", [["available", "На складе"], ["empty", "Нет в наличии"]]],
    ["limit", "Лимит", ["5", "10", "15", "20", "50"].map((n) => [n, n])],
  ];
  const activeFilters = filterFields.filter(([name]) => filters[name]);

  return (
    <>
      <div className="page-heading">
        <h1>Товары <span className="count">{catalog && products.length}</span></h1>
        <button className="btn primary" onClick={() => openDialog("add")} disabled={!catalog?.categories}>
          <Plus size={17} />Добавить товар
        </button>
      </div>
      <section className="panel overflow-hidden">
        <div className="toolbar">
          <label className="search"><Search size={17} />
            <input type="search" placeholder="Поиск товаров" aria-label="Поиск товаров"
              value={filters.q ?? ""} onChange={(e) => changeFilter("q", e.target.value)} />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select className="field w-auto! max-w-36 sm:max-w-48" aria-label="Категория"
              value={filters.categoryId ?? ""} onChange={(e) => changeFilter("categoryId", e.target.value)}>
              <option value="">Все категории</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button className="btn" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={16} />Фильтры {activeFilters.length || ""}
            </button>
            {query && <button className="text-link px-2" aria-label="Сбросить" onClick={() => window.history.replaceState(null, "", "/products")}>
              <span className="hidden sm:inline">Сбросить</span><X className="sm:hidden" size={17} />
            </button>}
          </div>
        </div>
        {showFilters && <div className="filters">
          {filterFields.map(([name, label, options]) => (
            <label key={name} className="field-label">{label}
              <select className="field" value={filters[name] ?? ""} onChange={(e) => changeFilter(name, e.target.value)}>
                <option value="">Все</option>
                {options.map(([value, text]) => <option value={value} key={value}>{text}</option>)}
              </select>
            </label>
          ))}
        </div>}
        {!showFilters && activeFilters.length > 0 && <div className="flex flex-wrap gap-2 px-4 pb-4">
          {activeFilters.map(([name, label, options]) => (
            <button key={name} className="flex items-center gap-1 rounded-md bg-muted px-3 py-1.5 text-xs"
              onClick={() => changeFilter(name, "")}>
              {label} · {options.find(([value]) => value === filters[name])?.[1]} <X size={13} />
            </button>
          ))}
        </div>}
        {!dialog && (message || catalog?.error) && <p role="alert" className="notice">{message || catalog.error.message}</p>}
        <Table className="products">
          <TableHeader><TableRow>
            {["ID", "Фото", "Название", "Категория", "Цена", "Размеры", "Цвета", "Остаток", "Статус", "Действия"].map(
              (heading) => <TableHead key={heading}>{heading}</TableHead>
            )}
          </TableRow></TableHeader>
          <TableBody>
            {products.map((p, index) => (
              <TableRow key={p.id}>
                <TableCell className="text-muted-foreground"><span className="mobile-id">ID </span>{p.id}</TableCell>
                <TableCell><Image unoptimized loading={index < 5 ? "eager" : "lazy"} className="thumb" width={48} height={48} src={p.image} alt={p.name} /></TableCell>
                <TableCell>
                  <button className="product-link" onClick={() => openDialog("view", p)}><strong>{p.name}</strong></button>
                </TableCell>
                <TableCell className="wrap-anywhere">{categories.find((c) => c.id === p.categoryId)?.name}</TableCell>
                <TableCell className="price">{p.price.toLocaleString("ru-RU")} TJS</TableCell>
                <TableCell>
                  <div className="flex max-w-32 flex-wrap gap-1">
                    {sizes.filter((s) => p.variants.some((v) => v.size === s)).map((s) => (
                      <span className="size-tag" key={s}>{s}</span>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex max-w-20 flex-wrap gap-1.5">
                    {[...new Set(p.variants.map((v) => v.color))].map((c) => (
                      <span className="swatch" key={c} role="img" aria-label={colors[c][0]}
                        style={{ background: colors[c][1] }} />
                    ))}
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap">{quantity(p)} шт.</TableCell>
                <TableCell>
                  <button aria-pressed={p.status} className={p.status ? "badge active" : "badge"} disabled={busy}
                    onClick={() => updateProduct(saveProduct(p.id, { status: !p.status }))}>
                    {p.status ? "Активен" : "Скрыт"}
                  </button>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    <button className="icon-button" aria-label="Подробнее" onClick={() => openDialog("view", p)}><Eye size={16} /></button>
                    <button className="icon-button" aria-label="Редактировать" onClick={() => openDialog("edit", p)}><Pencil size={16} /></button>
                    <button className="icon-button" aria-label="Удалить" onClick={() => openDialog("delete", p)}><Trash2 size={16} /></button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {!catalog && <p className="empty">Загрузка товаров…</p>}
        {catalog?.products && !products.length && <p className="empty">Товары не найдены</p>}
      </section>

      <Dialog open={!!dialog} onOpenChange={(open) => {
        if (!open && !busy) { setDialog(""); setMessage(""); }
      }}>
        <DialogContent className={dialog === "delete" ? "" : "wide"}>
          <DialogTitle className="pr-8 break-words">
            {dialog === "view" && selected.name}
            {dialog === "add" && "Добавить товар"}
            {dialog === "edit" && "Редактировать товар"}
            {dialog === "delete" && "Удалить товар?"}
          </DialogTitle>

          {dialog === "view" && <>
            <div className="flex gap-5 max-sm:flex-col">
              <Image unoptimized className="size-44 rounded-xl object-cover max-sm:self-center" src={image} width={176} height={176} alt={selected.name} />
              <div className="min-w-0 space-y-2 break-words">
                <div className="text-xl font-semibold">{selected.price.toLocaleString("ru-RU")} TJS</div>
                <DialogDescription>{selected.description || "Без описания"}</DialogDescription>
                <p>{categories.find((c) => c.id === selected.categoryId)?.name} · {selected.gender}</p>
                <p>На складе — {quantity(selected)} шт.</p>
                <span className={selected.status ? "badge active" : "badge"}>{selected.status ? "Активен" : "Скрыт"}</span>
              </div>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead>Размер</TableHead><TableHead>Цвет</TableHead><TableHead>Количество</TableHead></TableRow></TableHeader>
              <TableBody>{variants.map((v) => (
                <TableRow key={v.size + v.color}>
                  <TableCell>{v.size}</TableCell>
                  <TableCell><span className="flex items-center gap-2"><span className="swatch" style={{ background: colors[v.color][1] }} />{colors[v.color][0]}</span></TableCell>
                  <TableCell>{v.quantity} шт.</TableCell>
                </TableRow>
              ))}</TableBody>
            </Table>
            <div className="form-actions">
              <button className="btn" onClick={() => openDialog("delete", selected)}>Удалить</button>
              <button className="btn primary" onClick={() => openDialog("edit", selected)}><Pencil size={15} />Редактировать</button>
            </div>
          </>}

          {dialog === "delete" && <>
            <DialogDescription>Товар «{selected.name}» и все его варианты будут удалены.</DialogDescription>
            {message && <p className="notice" role="alert">{message}</p>}
            <div className="form-actions">
              <button className="btn" disabled={busy} onClick={() => openDialog("")}>Отмена</button>
              <button className="btn danger" disabled={busy} onClick={() => updateProduct(deleteItem("products", selected.id))}>Удалить</button>
            </div>
          </>}

          {(dialog === "add" || dialog === "edit") && (
            <form className="grid min-w-0 gap-4" onSubmit={submit}>
              <div className="grid grid-cols-2 gap-3">
                <label className="field-label">Название
                  <input className="field" name="name" required defaultValue={selected?.name} placeholder="Футболка Oversize" />
                </label>
                <label className="field-label">Категория
                  <select name="categoryId" className="field" required defaultValue={selected?.categoryId ?? currentCategory?.id ?? ""}>
                    <option value="" disabled>Выберите категорию</option>
                    {categories.map((c) => <option value={c.id} key={c.id}>{c.name}</option>)}
                  </select>
                </label>
                <label className="field-label">Цена, TJS
                  <input name="price" type="number" step="0.01" min="0" className="field" required defaultValue={selected?.price} placeholder="0" />
                </label>
                <label className="field-label">Пол
                  <select name="gender" className="field" defaultValue={selected?.gender ?? "Унисекс"}>
                    {genders.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </label>
              </div>
              {!categories.length && <Link className="text-link underline" href="/categories">Сначала добавьте категорию</Link>}
              <div className="flex items-center gap-3">
                {/^https?:\/\/[^/\s]+|^\/images\/\S+/i.test(image)
                  ? <Image unoptimized className="preview" src={image} width={68} height={68} alt="Превью" />
                  : <div className="preview grid place-items-center"><ImageIcon size={21} /></div>}
                <label className="field-label flex-1">Ссылка на фото
                  <input className="field" value={image} onChange={(e) => setImage(e.target.value.trim())} placeholder="https://…" required />
                </label>
              </div>
              <label className="field-label">Описание
                <textarea className="field" name="description" defaultValue={selected?.description} />
              </label>
              <div className="flex items-center justify-between">
                <strong className="font-semibold">Варианты</strong>
                <button type="button" className="text-link" onClick={addVariant} disabled={variants.length === 48}>
                  <Plus size={15} />Добавить вариант
                </button>
              </div>
              <div className="grid gap-2">
                <div className="variant-row text-xs text-muted-foreground"><span>Размер</span><span>Цвет</span><span>Кол-во</span></div>
                {variants.map((v, index) => (
                  <div className="variant-row" key={index}>
                    <select className="field" aria-label="Размер" value={v.size} onChange={(e) => changeVariant(index, "size", e.target.value)}>
                      {sizes.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <select className="field" aria-label="Цвет" value={v.color} onChange={(e) => changeVariant(index, "color", e.target.value)}>
                      {Object.entries(colors).map(([key, [color]]) => <option key={key} value={key}>{color}</option>)}
                    </select>
                    <input className="field" aria-label="Количество" type="number" min="0" required value={v.quantity}
                      onChange={(e) => changeVariant(index, "quantity", e.target.value)} />
                    <button type="button" className="icon-button" aria-label="Удалить вариант" disabled={variants.length === 1}
                      onClick={() => setVariants(variants.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
              <label className="flex items-center gap-2 text-[13px]">
                <input className="size-4 accent-black" type="checkbox" name="status" defaultChecked={selected?.status ?? true} />
                Активный товар
              </label>
              {message && <p className="notice" role="alert">{message}</p>}
              <div className="form-actions">
                <button type="button" className="btn" onClick={() => openDialog("")} disabled={busy}>Отмена</button>
                <button className="btn primary" type="submit" disabled={busy || !categories.length}>Сохранить</button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
