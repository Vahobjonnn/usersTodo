import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shirt, Layers, Package, PackageX, Plus, ChevronRight } from "lucide-react";
import { getCatalog } from "./actions";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

function quantity(product) {
  return product.variants.reduce((sum, item) => sum + item.quantity, 0);
}

export default async function Dashboard() {
  const { products, categories, error } = await getCatalog();
  if (error) return <div className="notice">{error.message} <Link href="/">Повторить</Link></div>;

  const stock = products.reduce((total, product) => total + quantity(product), 0);
  const empty = products.filter((product) => quantity(product) === 0).length;
  const latest = products.slice(-6).reverse();
  const stats = [
    { title: "Всего товаров", value: products.length, icon: Shirt, href: "/products" },
    { title: "Категории", value: categories.length, icon: Layers, href: "/categories" },
    { title: "На складе", value: stock, icon: Package, href: "/products?stock=available" },
    { title: "Нет в наличии", value: empty, icon: PackageX, href: "/products?stock=empty" },
  ];
  const date = new Date().toLocaleDateString("ru-RU", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <>
      <header className="page-heading overview-heading">
        <div>
          <h1>Обзор магазина</h1>
          <p className="mt-1.5 text-[13px] text-muted-foreground first-letter:uppercase">{date}</p>
        </div>
        <Link href="/products?new=1" className="btn primary">
          <Plus size={17} />Добавить товар
        </Link>
      </header>

      <section className="stats panel" aria-label="Статистика">
        {stats.map(({ title, value, icon: Icon, href }) => (
          <Link className="stat" href={href} key={title}>
            <p><Icon size={16} />{title}</p>
            <strong>{value}</strong>
          </Link>
        ))}
      </section>

      <section className="panel overflow-hidden">
        <div className="panel-heading">
          <h2>Последние товары</h2>
          <Link href="/products" className="text-link">Все товары <ArrowRight size={16} /></Link>
        </div>
        <Table className="latest">
          <TableHeader><TableRow>
            <TableHead>Товар</TableHead>
            <TableHead className="hide-mobile">Категория</TableHead>
            <TableHead>Цена</TableHead>
            <TableHead className="hide-small">Остаток</TableHead>
            <TableHead className="hide-mobile">Статус</TableHead>
            <TableHead><span className="sr-only">Подробнее</span></TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {latest.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <Link className="product-link" href={`/products?id=${p.id}`}>
                    <Image className="thumb" loading="eager" src={p.image} unoptimized width={48} height={48} alt="" />
                    <div><strong>{p.name}</strong><small>ID {p.id}</small></div>
                  </Link>
                </TableCell>
                <TableCell className="hide-mobile">{categories.find((c) => c.id === p.categoryId)?.name}</TableCell>
                <TableCell className="price">{p.price.toLocaleString("ru-RU")} TJS</TableCell>
                <TableCell className="hide-small">{quantity(p)} шт.</TableCell>
                <TableCell className="hide-mobile">
                  <span className={p.status ? "badge active" : "badge"}>{p.status ? "Активен" : "Скрыт"}</span>
                </TableCell>
                <TableCell><Link href={`/products?id=${p.id}`} className="icon-button"
                  aria-label={`Открыть ${p.name}`}><ChevronRight size={17} /></Link></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {!latest.length && <p className="empty">В каталоге пока нет товаров</p>}
      </section>
    </>
  );
}
