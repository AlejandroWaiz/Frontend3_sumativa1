import { useTranslation } from 'react-i18next'

export default function SkeletonCard() {
  const { t } = useTranslation()

  return (
    <article className="skeleton-card" aria-label={t('skeleton.loading')}>
      <div className="skeleton-line skeleton-line--short" />
      <div className="skeleton-line" />
      <div className="skeleton-line" />
      <div className="skeleton-line skeleton-line--medium" />
    </article>
  )
}
