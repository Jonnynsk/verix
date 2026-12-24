export interface HubSeoData {
  docType: string;
  categorySlug: string;
  title: string;
  h1: string;
  description?: string;
  hubVinitelny?: string;
  seoHtmlText?: string;
  "SEO_HTML_Текст"?: string;
  "Категория 1 (Сборный хаб)"?: string;
  "Название хаба (Кат 2)"?: string;
}

const DOC_TYPE_TEMPLATES: Record<string, (categoryName: string) => string> = {
  deklaraciya: (categoryName) =>
    `Оформление декларации соответствия на ${categoryName} для Wildberries и Ozon. Проверьте товар в таблице и получите расчет стоимости.`,
  sertifikat: (categoryName) =>
    `Оформление сертификата соответствия на ${categoryName} для Wildberries и Ozon. Проверьте товар в таблице и получите расчет стоимости.`,
  "otkaznoe-pismo": (categoryName) =>
    `Оформление отказного письма на ${categoryName} для Wildberries и Ozon. Проверьте, нужен ли сертификат, и получите расчет стоимости.`,
  sgr: (categoryName) =>
    `Оформление СГР на ${categoryName} для продажи на Wildberries и Ozon. Проверьте товар в таблице и получите расчет стоимости.`,
};

function getMixedHubName(hub: HubSeoData): string {
  return (
    hub["Категория 1 (Сборный хаб)"] ||
    hub["Название хаба (Кат 2)"] ||
    hub.categorySlug
  );
}

function getRegularHubName(hub: HubSeoData): string {
  return (
    hub.hubVinitelny ||
    hub["Название хаба (Кат 2)"] ||
    hub.categorySlug
  );
}

export function getHubDescription(hub: HubSeoData): string {
  if (hub.description) {
    return hub.description;
  }

  if (hub.docType === "dokumenty") {
    const categoryName = getMixedHubName(hub);
    return `Какой документ нужен для продажи товаров из категории «${categoryName}» на WB и Ozon: сертификат, декларация или отказное письмо. Найдите товар в списке и получите расчет стоимости.`;
  }

  const categoryName = getRegularHubName(hub);
  const template = DOC_TYPE_TEMPLATES[hub.docType];

  if (template) {
    return template(categoryName);
  }

  return `Документы для продажи товаров категории «${categoryName}» на Wildberries и Ozon. Проверьте товар в таблице и получите расчет стоимости.`;
}
