import type { InquiryType } from '../../../shared/inquiry';
import type { ProductItem } from '../../data/siteContent';
import { products } from '../../data/siteContent';
import { SectionIntro } from '../enterprise/SectionIntro';

interface ProductsProps {
  onSelectInquiry: (type: InquiryType) => void;
}

interface ProductPartProps {
  product: ProductItem;
}

function ProductMeta({ product }: ProductPartProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="meta">{product.meta}</p>
      <span className="font-mono text-[11px] tabular-nums text-brand">
        {product.code}
      </span>
    </div>
  );
}

function ProductHeading({ product }: ProductPartProps) {
  return (
    <>
      <h3
        id={`${product.id}-title`}
        className="headline mt-5 text-[clamp(1.6rem,2.8vw,2.2rem)] text-ink"
      >
        {product.name}
      </h3>
      <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-brand">
        {product.category}
      </p>
      <p
        className={`mt-4 text-[14px] leading-7 text-body ${
          product.featured ? 'max-w-[720px]' : 'max-w-[560px]'
        }`}
      >
        {product.description}
      </p>
    </>
  );
}

function ProductFeatures({ product }: ProductPartProps) {
  return (
    <>
      <p className="meta mt-8">{product.featuresLabel}</p>
      <ol
        className={
          product.featured
            ? 'mt-4 grid grid-cols-1 gap-x-12 border-t border-line sm:grid-cols-2'
            : 'mt-4 border-t border-line'
        }
      >
        {product.features.map((feature, index) => (
          <li
            key={feature.title}
            className="flex gap-4 border-b border-line py-4"
          >
            <span className="font-mono text-[10px] tabular-nums text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="text-[13px] font-medium text-ink">
                {feature.title}
              </p>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                {feature.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

interface ProductActionsProps extends ProductPartProps {
  onSelectInquiry: (type: InquiryType) => void;
}

function ProductActions({ product, onSelectInquiry }: ProductActionsProps) {
  return (
    <div className="mt-auto pt-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
        {product.status}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={() => onSelectInquiry(product.inquiryType)}
          className="btn-primary"
        >
          {product.ctaLabel}
        </button>
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          {product.urlLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

export function Products({ onSelectInquiry }: ProductsProps) {
  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="border-b border-line bg-surface py-24 lg:py-28"
    >
      <div className="shell">
        <SectionIntro
          eyebrow="Products / In-house Products"
          titleId="products-title"
          title="프로덕트는 따로, 운영은 하나의 체계로"
          description="구독형 vCISO의 인증 여정은 전용 플랫폼에서, 개인정보 처리 흐름은 secuPrivacy로, 보안위협 흐름은 ThreatGraph SecOps로 상시 운영합니다. SecuDecode의 페이로드 분석과 SecCheck One의 공개 점검으로 현장 확인까지 한 체계로 연결합니다."
        />

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              aria-labelledby={`${product.id}-title`}
              className={`flex h-full flex-col border border-line bg-panel p-7 lg:p-10 ${
                product.featured ? 'lg:col-span-2' : ''
              }`}
            >
              <ProductMeta product={product} />
              <ProductHeading product={product} />
              <ProductFeatures product={product} />
              <ProductActions
                product={product}
                onSelectInquiry={onSelectInquiry}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
