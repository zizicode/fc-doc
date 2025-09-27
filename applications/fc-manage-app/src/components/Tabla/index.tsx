"use client"

import type React from "react"
import { useState, useMemo, useRef, useEffect, useCallback, type ReactNode } from "react"
import { BiFilterAlt, BiSortAlt2 } from "react-icons/bi"
import "./table.scss"


export interface Columns<T> {
  key: keyof T
  label: string | ReactNode
  render?: (item: T) => React.ReactNode
  width?: string | number
}

interface TableProps<T extends { created_at: string }> {
  data: T[]
  columns: Columns<T>[]
  initialSearch?: string | ""
}

function TableDetails<T extends { created_at: string }>({ data, columns, initialSearch }: TableProps<T>) {
  const [search, setSearch] = useState(initialSearch)
  const [page, setPage] = useState(1)
  const [orderDesc, setOrderDesc] = useState(true)
  const [isStabilizing, setIsStabilizing] = useState(false)
  const itemsPerPage = 10

  const filteredData = useMemo(() => {
    let result = [...data]

    if (search) {
      result = result.filter((item) =>
        Object.values(item).some((value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(search.toLowerCase()),
        ),
      )
    }

    result.sort((a, b) => {
      return orderDesc
        ? new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        : new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    })

    return result
  }, [data, search, orderDesc])

  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage)
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const headerScrollRef = useRef<HTMLDivElement>(null)
  const bodyScrollRef = useRef<HTMLDivElement>(null)
  const headerTableRef = useRef<HTMLTableElement>(null)
  const bodyTableRef = useRef<HTMLTableElement>(null)
  const debounceTimerRef = useRef<NodeJS.Timeout | undefined>(undefined)

  const syncColumnWidths = useCallback(() => {
    const headerTable = headerTableRef.current
    const bodyTable = bodyTableRef.current
    const container = bodyScrollRef.current

    if (!headerTable || !bodyTable || !container) return

    const headerCells = headerTable.querySelectorAll("th") as NodeListOf<HTMLTableCellElement>
    const firstRowCells = bodyTable.querySelectorAll("tbody tr:first-child td") as NodeListOf<HTMLTableCellElement>

    if (headerCells.length === 0) return

    setIsStabilizing(true)

    headerCells.forEach((cell) => {
      cell.style.width = "auto"
      cell.style.minWidth = "auto"
      cell.style.maxWidth = "none"
    })
    firstRowCells.forEach((cell) => {
      cell.style.width = "auto"
      cell.style.minWidth = "auto"
      cell.style.maxWidth = "none"
    })

    headerTable.style.tableLayout = "auto"
    bodyTable.style.tableLayout = "auto"
    headerTable.style.width = "auto"
    bodyTable.style.width = "auto"

    setTimeout(() => {
      const containerWidth = container.clientWidth

      const naturalWidths: number[] = []
      for (let i = 0; i < headerCells.length; i++) {
        const headerWidth = headerCells[i].scrollWidth
        const bodyWidth = firstRowCells[i]?.scrollWidth || 0
        const naturalWidth = Math.max(headerWidth, bodyWidth, 80)
        naturalWidths.push(naturalWidth)
      }

      const totalNaturalWidth = naturalWidths.reduce((sum, width) => sum + width, 0)

      if (totalNaturalWidth <= containerWidth) {
        const extraSpace = containerWidth - totalNaturalWidth
        const distributedWidths = naturalWidths.map((width) => {
          const proportion = width / totalNaturalWidth
          return Math.floor(width + extraSpace * proportion)
        })

        headerCells.forEach((cell, index) => {
          const finalWidth = distributedWidths[index]
          cell.style.width = `${finalWidth}px`
          cell.style.minWidth = `${finalWidth}px`
        })

        firstRowCells.forEach((cell, index) => {
          const finalWidth = distributedWidths[index]
          cell.style.width = `${finalWidth}px`
          cell.style.minWidth = `${finalWidth}px`
        })

        headerTable.style.width = "100%"
        bodyTable.style.width = "100%"
      } else {
        headerCells.forEach((cell, index) => {
          const naturalWidth = naturalWidths[index]
          cell.style.width = `${naturalWidth}px`
          cell.style.minWidth = `${naturalWidth}px`
        })

        firstRowCells.forEach((cell, index) => {
          const naturalWidth = naturalWidths[index]
          cell.style.width = `${naturalWidth}px`
          cell.style.minWidth = `${naturalWidth}px`
        })

        headerTable.style.width = `${totalNaturalWidth}px`
        bodyTable.style.width = `${totalNaturalWidth}px`
      }

      setTimeout(() => setIsStabilizing(false), 200)
    }, 0)
  }, [])

  const debouncedSyncColumnWidths = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }
    debounceTimerRef.current = setTimeout(() => {
      syncColumnWidths()
    }, 150)
  }, [syncColumnWidths])

  useEffect(() => {
    const headerScroll = headerScrollRef.current
    const bodyScroll = bodyScrollRef.current

    if (!headerScroll || !bodyScroll) return

    const syncHeaderScroll = () => {
      bodyScroll.scrollLeft = headerScroll.scrollLeft
    }

    const syncBodyScroll = () => {
      headerScroll.scrollLeft = bodyScroll.scrollLeft
    }

    headerScroll.addEventListener("scroll", syncHeaderScroll)
    bodyScroll.addEventListener("scroll", syncBodyScroll)

    return () => {
      headerScroll.removeEventListener("scroll", syncHeaderScroll)
      bodyScroll.removeEventListener("scroll", syncBodyScroll)
    }
  }, [])

  useEffect(() => {
    debouncedSyncColumnWidths()
  }, [paginatedData.length, columns.length, debouncedSyncColumnWidths])

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      debouncedSyncColumnWidths()
    })

    if (bodyScrollRef.current) {
      resizeObserver.observe(bodyScrollRef.current)
    }

    return () => {
      resizeObserver.disconnect()
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [debouncedSyncColumnWidths])

  return (
    <div className={`table-container ${isStabilizing ? "stabilizing" : ""}`}>
      <div className="table-toolbar">
        <div className="search-wrapper">
          <input
            id="search"
            name="search-table"
            type="search"
            className="search-input"
            placeholder="Buscar en todos los campos..."
            autoComplete="off"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
        </div>
        <div className="toolbar-actions">
          <button
            onClick={() => setOrderDesc((prev) => !prev)}
            className={`filter-button ${orderDesc ? "active" : ""}`}
            title={orderDesc ? "Más recientes primero" : "Más antiguos primero"}
          >
            <BiSortAlt2 />
            <span>{orderDesc ? "Recientes" : "Antiguos"}</span>
          </button>
          <div className="results-count">
            {filteredData.length} resultado{filteredData.length !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <div className="table-header-container" ref={headerScrollRef}>
          <table className="custom-table" ref={headerTableRef}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={String(col.key)} style={col.width ? { width: col.width } : undefined}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
          </table>
        </div>

        <div className="table-body-container" ref={bodyScrollRef}>
          <table className="custom-table" ref={bodyTableRef}>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item, idx) => (
                  <tr key={idx}>
                    {columns.map((col) => (
                      <td
                        key={String(col.key)}
                        style={col.width ? { width: col.width } : undefined}
                        title={col.render ? undefined : String(item[col.key])}
                      >
                        {col.render ? col.render(item) : String(item[col.key])}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="no-data">
                    <div className="no-data-content">
                      <BiFilterAlt size={24} />
                      <span>No hay datos disponibles</span>
                      {search && <small>Intenta con otros términos de búsqueda</small>}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="table-pagination">
          <div className="pagination-info">
            <span>
              Mostrando {(page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredData.length)} de{" "}
              {filteredData.length}
            </span>
          </div>
          <div className="pagination-controls">
            <button onClick={() => setPage(1)} disabled={page === 1} className="pagination-btn">
              ««
            </button>
            <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1} className="pagination-btn">
              ‹ Anterior
            </button>
            <span className="page-indicator">
              Página {page} de {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="pagination-btn"
            >
              Siguiente ›
            </button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="pagination-btn">
              »»
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TableDetails