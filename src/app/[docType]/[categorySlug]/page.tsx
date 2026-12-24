import type { Metadata } from "next";
import { notFound } from "next/navigation";

import hubsData from "@/data/hubs.json";
import productsData from "@/data/products.json";
import { ProductsTable } from "./ProductsTable";
import { SeoContent } from "./SeoContent";
import { getHubDescription, type HubSeoData } from "./hubSeo";
// import { SocialCta } from "@/components/SocialCta";
import { seoPathUrl, SEO_CANONICAL_URL, SEO_SITE_NAME } from "@/constants/seo";
import { PHONE_TEL, SITE_EMAIL } from "@/constants/site";

import styles from "./page.module.scss";

interface PageProps {
  params: Promise<{
    docType: string;
    categorySlug: string;
  }>;
}

const hubs = hubsData as HubSeoData[];

export const dynamicParams = false;

function findHub(docType: string, categorySlug: string) {
  return hubs.find(
    (hub) => hub.docType === docType && hub.categorySlug === categorySlug,
  );
}

export function generateStaticParams() {
  return hubs.map((hub) => ({
    docType: hub.docType,
    categorySlug: hub.categorySlug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { docType, categorySlug } = await params;
  const hub = findHub(docType, categorySlug);

  if (!hub) {
    return {
      title: "Документ не найден",
    };
  }

  const title = hub.title || hub.h1 || `Оформление документации (${docType})`;
  const description = getHubDescription(hub);
  const url = seoPathUrl(`${docType}/${categorySlug}`);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
    },
    twitter: {
      title,
      description,
    },
  };
}

export default async function ProgrammaticSeoPage({ params }: PageProps) {
  const { docType, categorySlug } = await params;
  const products = productsData as Array<any>;
  const hub = findHub(docType, categorySlug);

  if (!hub) {
    notFound();
  }

  // Filter products matching current docType & categorySlug (or matching url)
  const categoryProducts = products.filter(
    (p) =>
      (p.docType === docType && p.categorySlug === categorySlug) ||
      (p.url && p.url.includes(`${docType}/${categorySlug}`)),
  );

  const pageUrl = seoPathUrl(`${docType}/${categorySlug}`);

  let finalSeoHtml =
    hub.seoHtmlText || hub["SEO_HTML_Текст"];

  if (!finalSeoHtml && docType === "dokumenty") {
    finalSeoHtml = `
      <h2>Правила реализации и разрешительная документация</h2>
      <p>Для законного производства, импорта и продажи данной продукции на территории РФ и стран ЕАЭС (включая реализацию через Wildberries, Ozon, Яндекс.Маркет) требуется обязательное подтверждение безопасности. В зависимости от точного кода ТН ВЭД, назначения и характеристик изделия, оформляется Сертификат соответствия, Декларация или Отказное письмо.</p>
      <p>Торговля без разрешительных документов влечет штрафы, конфискацию товаров и блокировку карточек на маркетплейсах. Найдите вашу продукцию в таблице выше, чтобы узнать точный тип требуемого документа, или оставьте заявку на бесплатный аудит.</p>
      <h2>Штрафы</h2>\n<p>Несоблюдение правил сертификации может привести к серьезным последствиям, включая:</p>\n<ul>\n    <li>Удержание товара на складе маркетплейса.</li>\n    <li>Блокировка аккаунта продавца.</li>\n    <li>Проверки со стороны Роспотребнадзора и возможные штрафы.</li>\n</ul>\n\n<h2>Порядок оформления</h2>\n<p>Оформление документа включает следующие этапы:</p>\n<ol>\n    <li>Аудит продукции (определение кода ТН ВЭД, подбор регламента ТР ТС или схемы декларирования).</li>\n    <li>Сбор пакета документов.</li>\n    <li>Проведение испытаний в аккредитованной лаборатории.</li>\n    <li>Оформление и регистрация документа в Едином реестре ФСА.</li>\n</ol>\n\n<h2>Что потребуется от вас</h2>\n<p>Для успешного оформления  вам понадобятся следующие документы:</p>\n<ul>\n    <li>Реквизиты (ИНН, ОГРН).</li>\n    <li>Описание и состав продукции.</li>\n    <li>Технические условия (ТУ) или ГОСТ (для РФ).</li>\n    <li>Контракт/инвойс (для импорта).</li>\n    <li>Макет этикетки.</li>\n</ul>\n<p>Также потребуется ЭЦП для регистрации в реестре Росаккредитации и протокол испытаний, полученный в аккредитованной лаборатории. Наша техподдержка готова помочь на каждом этапе процесса.</p>`;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Главная",
            item: SEO_CANONICAL_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: docType.toUpperCase(),
            item: seoPathUrl(docType),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: hub.h1 || categorySlug,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: hub.h1,
        description: getHubDescription(hub),
        provider: {
          "@type": "Organization",
          name: SEO_SITE_NAME,
          url: SEO_CANONICAL_URL,
          telephone: PHONE_TEL,
          email: SITE_EMAIL,
        },
        areaServed: "RU",
        url: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className={styles.hero} aria-labelledby="seo-hero-title">
        <div className={styles.hero__inner}>
          <h1 id="seo-hero-title" className={styles.hero__title}>
            {hub.h1}
          </h1>

          <p className={styles.hero__lead}>
            Найдите свой товар в списке ниже и оставьте заявку на бесплатный
            расчет стоимости оформления документов для маркетплейсов.
          </p>
        </div>
      </section>

      {/* Products Table Section with Search */}
      <ProductsTable products={categoryProducts} categoryTitle={hub.h1} />

      {/* SEO HTML Text Section */}
      <SeoContent html={finalSeoHtml} />

      {/* Social CTA Block */}
      {/* <SocialCta /> */}
    </>
  );
}
