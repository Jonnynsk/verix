"use client";

import { useState, useMemo } from "react";
import { OrderModal } from "@/components/OrderModal";

import styles from "./ProductsTable.module.scss";

interface Product {
  name: string;
  documents?: string;
  [key: string]: any;
}

interface ProductsTableProps {
  products: Product[];
  categoryTitle: string;
}

type DocumentTone =
  | "certificate"
  | "declaration"
  | "sgr"
  | "refusal"
  | "voluntary"
  | "neutral";

const DOCUMENT_TONE_CLASS: Record<DocumentTone, string> = {
  certificate: styles.section__doc_certificate,
  declaration: styles.section__doc_declaration,
  sgr: styles.section__doc_sgr,
  refusal: styles.section__doc_refusal,
  voluntary: styles.section__doc_voluntary,
  neutral: styles.section__doc_neutral,
};

function getProductDocument(product: Product) {
  return product.documents || product["Документы"] || "—";
}

function splitDocuments(documentLabel: string) {
  return documentLabel
    .split(/\s+или\s+/i)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
}

function getDocumentTone(label: string): DocumentTone {
  const value = label.toLowerCase();

  if (value.includes("добровольн")) return "voluntary";
  if (value.includes("отказн")) return "refusal";
  if (value.includes("свидетельств") || value.includes("сгр")) return "sgr";
  if (value.includes("сертификат")) return "certificate";
  if (value.includes("декларац")) return "declaration";

  return "neutral";
}

function DocumentBadges({ documentLabel }: { documentLabel: string }) {
  const parts = splitDocuments(documentLabel);

  return (
    <span className={styles.section__docs}>
      {parts.map((part) => (
        <span
          key={part}
          className={`${styles.section__doc} ${DOCUMENT_TONE_CLASS[getDocumentTone(part)]}`}
        >
          {part}
        </span>
      ))}
    </span>
  );
}

export function ProductsTable({ products, categoryTitle }: ProductsTableProps) {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [isUnknownProductOpen, setIsUnknownProductOpen] = useState(false);

  const closeModal = () => {
    setSelectedProduct(null);
    setIsUnknownProductOpen(false);
  };

  const openProductOrder = (productName: string) => {
    setIsUnknownProductOpen(false);
    setSelectedProduct(productName);
  };

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter((p) => p.name?.toLowerCase().includes(q));
  }, [products, search]);

  return (
    <>
      <section
        className={styles.section}
        aria-labelledby="products-table-heading"
      >
        <div className={styles.section__inner}>
          <div className={styles.section__header}>
            <h2 id="products-table-heading" className={styles.section__title}>
              Перечень продукции ({filteredProducts.length})
            </h2>

            <div className={styles.section__searchWrapper}>
              <svg
                className={styles.section__searchIcon}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35"
                />
              </svg>
              <input
                type="text"
                className={styles.section__searchInput}
                placeholder="Поиск по наименованию..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Поиск по наименованию продукции"
              />
            </div>
          </div>

          <div className={styles.section__tableContainer}>
            {filteredProducts.length === 0 ? (
              <div className={styles.section__empty}>
                По вашему запросу ничего не найдено. Попробуйте изменить
                параметры поиска.
              </div>
            ) : (
              <>
                <table className={styles.section__table}>
                  <thead>
                    <tr>
                      <th style={{ width: "60px" }}>№</th>
                      <th>Наименование продукции</th>
                      <th>Требуемый документ</th>
                      <th style={{ width: "150px", textAlign: "center" }}>
                        Заявка
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td style={{ fontWeight: 500, color: "#0f172a" }}>
                          {product.name}
                        </td>
                        <td>
                          <DocumentBadges
                            documentLabel={getProductDocument(product)}
                          />
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <button
                            type="button"
                            onClick={() => openProductOrder(product.name)}
                            className={styles.section__button}
                          >
                            Оформить
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <ul className={styles.section__cards}>
                  {filteredProducts.map((product, index) => (
                    <li key={index} className={styles.section__card}>
                      <p className={styles.section__cardName}>{product.name}</p>
                      <DocumentBadges
                        documentLabel={getProductDocument(product)}
                      />
                      <button
                        type="button"
                        onClick={() => openProductOrder(product.name)}
                        className={`${styles.section__button} ${styles.section__cardButton}`}
                      >
                        Оформить
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className={styles.section__missing}>
            <div className={styles.section__missingText}>
              <p className={styles.section__missingTitle}>Не нашли свой товар?</p>
              <p className={styles.section__missingHint}>
                Точный тип документа зависит от кода ТН ВЭД, состава, назначения
                и возрастной группы. Если позиции нет в списке, напишите
                название — подскажем документ и схему оформления.
              </p>
            </div>
            <button
              type="button"
              className={styles.section__missingButton}
              onClick={() => {
                setSelectedProduct(null);
                setIsUnknownProductOpen(true);
              }}
            >
             Узнать документ
            </button>
          </div>
        </div>
      </section>

      <OrderModal
        isOpen={Boolean(selectedProduct) || isUnknownProductOpen}
        onClose={closeModal}
        productName={selectedProduct}
      />
    </>
  );
}
