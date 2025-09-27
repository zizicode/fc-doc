import { useState, useMemo } from "react"
import type { TableProps, SortOrder } from "./type"
import styles from "./Table.module.scss"
import Action from "../Actions/Action"

function Table<T extends { created_at: string }>({
  type,
  data,
  columns,
  initialSearch = "",
  action,
  editingItem,
  onCloseEdit,
  renderEditForm,
}: TableProps<T>) {
  const [search, setSearch] = useState(initialSearch)
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = data

    // Apply search filter
    if (search.trim()) {
      filtered = data.filter((item) =>
        columns.some((column) => {
          const value = item[column.key]
          return String(value).toLowerCase().includes(search.toLowerCase())
        }),
      )
    }

    // Sort by created_at
    filtered.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime()
      const dateB = new Date(b.created_at).getTime()
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA
    })

    return filtered
  }, [data, search, sortOrder, columns])

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage)

  const handleSortToggle = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  //   const handleEdit = (item: T) => {
  //     onEdit?.(item)
  //   }

  const renderPaginationButtons = () => {
    const buttons = []
    const maxVisiblePages = 5

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          className={`${styles.pageButton} ${i === currentPage ? styles.active : ""}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>,
      )
    }

    return buttons
  }

  return (
    <div className={styles.tableContainer}>
      {/* Edit Section */}
      {editingItem && renderEditForm && (
        <div className={styles.editSection}>
          <div className={styles.editHeader}>
            <h3>Editar Item</h3>
            <button className={styles.button} onClick={onCloseEdit}>
              ✕
            </button>
          </div>
          {renderEditForm(editingItem)}
        </div>
      )}

      {/* Table Header */}
      <div className={styles.tableHeader}>
        <div className={styles.searchAndControls}>
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            id="search"
            name="search"
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />

          <div className={styles.controlButtons}>
            <button
              className={`${styles.button} ${sortOrder === "desc" ? styles.active : ""}`}
              onClick={handleSortToggle}
              title="Ordenar por fecha"
            >
              {sortOrder === "asc" ? "↑" : "↓"} Fecha
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        {paginatedData.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📋</div>
            <div className={styles.emptyText}>No se encontraron resultados</div>
            <div className={styles.emptySubtext}>
              {search ? "Intenta con otros términos de búsqueda" : "No hay datos disponibles"}
            </div>
          </div>
        ) : (
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                {columns.map((column, index) => (
                  <th key={index} className={styles.headerCell} style={{ width: column.width }}>
                    {column.label}
                  </th>
                ))}
                {
                  action && <th className={`${styles.headerCell} ${styles.fixed}`}></th>
                }
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              {paginatedData.map((item, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((column) => (
                    <td key={String(column.key)} className={styles.bodyCell} style={{ width: column.width }}>
                      {column.render ? column.render(item) : String(item[column.key])}
                    </td>
                  ))}
                  <td
                    className={`${styles.bodyCell} ${styles.fixed}`}
                  >
                    {type && action && <Action config={{ type, button: action, data: item }} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <div className={styles.paginationInfo}>
            Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredAndSortedData.length)} de{" "}
            {filteredAndSortedData.length} resultados
          </div>

          <div className={styles.paginationControls}>
            <button
              className={styles.pageButton}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ‹
            </button>

            {renderPaginationButtons()}

            <button
              className={styles.pageButton}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Table
