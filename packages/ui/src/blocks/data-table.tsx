/**
 * @registry name="data-table" type="block" title="DataTable" description="Sortable, searchable, selectable, and paginated hand-drawn ledger DataTable built on Inkwell Table." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Checkbox } from "../components/checkbox";
import { SearchInput } from "../components/form-field";
import { Pagination } from "../components/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/table";
import { SortIcon } from "../icons";
import { cn } from "../lib/cn";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableLabels {
  selected?: string;
  rows?: string;
  empty?: string;
  page?: string;
}

export interface DataTableProps<T extends { id: string }> {
  title?: string;
  data: T[];
  columns: DataTableColumn<T>[];
  pageSize?: number;
  searchPlaceholder?: string;
  selectable?: boolean;
  locale?: "en" | "vi";
  labels?: DataTableLabels;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  title,
  data,
  columns,
  pageSize = 4,
  searchPlaceholder,
  selectable = true,
  locale = "en",
  labels,
  className,
}: DataTableProps<T>) {
  const vi = locale === "vi";
  const resolvedPlaceholder = searchPlaceholder ?? (vi ? "Lọc bản ghi..." : "Filter entries...");
  const selectedLabel = labels?.selected ?? (vi ? "đã chọn" : "selected");
  const rowsLabel = labels?.rows ?? (vi ? "dòng" : "rows");
  const emptyLabel = labels?.empty ?? (vi ? "Không có bản ghi phù hợp trong sổ." : "No matching records in sketchbook ledger.");
  const pageLabel = labels?.page ?? (vi ? "Trang" : "Page");
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<(keyof T & string) | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [selected, setSelected] = React.useState<Set<string>>(() => new Set());
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q
      ? data.filter((row) =>
          columns.some((col) => String(row[col.key] ?? "").toLowerCase().includes(q)),
        )
      : [...data];

    if (sortKey) {
      list.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        if (typeof av === "number" && typeof bv === "number") {
          return sortDir === "asc" ? av - bv : bv - av;
        }
        return sortDir === "asc"
          ? String(av ?? "").localeCompare(String(bv ?? ""))
          : String(bv ?? "").localeCompare(String(av ?? ""));
      });
    }
    return list;
  }, [data, columns, query, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: keyof T & string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          {title ? <h4 className="ink-font-display text-lg font-bold">{title}</h4> : null}
          {selected.size > 0 ? (
            <Badge variant="seal">{selected.size} {selectedLabel}</Badge>
          ) : (
            <Badge variant="wash">{filtered.length} {rowsLabel}</Badge>
          )}
        </div>
        <SearchInput
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          onClear={() => {
            setQuery("");
            setPage(1);
          }}
          placeholder={resolvedPlaceholder}
          className="h-9 w-full sm:w-60"
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            {selectable ? <TableHead className="w-10" /> : null}
            {columns.map((col) => (
              <TableHead key={col.key}>
                {col.sortable ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--ink-accent)]"
                  >
                    <span>{col.header}</span>
                    <SortIcon size={12} />
                  </button>
                ) : (
                  col.header
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageRows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="py-8 text-center text-xs text-[var(--ink-muted)]"
              >
                {emptyLabel}
              </TableCell>
            </TableRow>
          ) : (
            pageRows.map((row) => {
              const isSelected = selected.has(row.id);
              return (
                <TableRow key={row.id} data-selected={isSelected}>
                  {selectable ? (
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleRow(row.id)}
                        aria-label={`Select row ${row.id}`}
                      />
                    </TableCell>
                  ) : null}
                  {columns.map((col) => (
                    <TableCell key={col.key}>
                      {col.render ? col.render(row) : String(row[col.key] ?? "")}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {totalPages > 1 ? (
        <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span className="ink-font-mono">
            {pageLabel} {safePage} / {totalPages}
          </span>
          <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      ) : null}
    </div>
  );
}
