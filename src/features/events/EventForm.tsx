'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import {
  CITIES_BY_COUNTRY,
  COUNTRIES,
  LANGUAGE_BY_COUNTRY,
  LOCALE_BY_COUNTRY,
  PRODUCERS,
} from '@/lib/countries'
import { getDateFormatHint, getValidationRules } from '@/lib/validations'
import { createEvent } from '@/services/eventsApi'
import type { EventFormValues, EventStatus } from '@/types/event'

const STATUS_OPTIONS: EventStatus[] = ['pending', 'started', 'finished']

export default function EventForm() {
  const router = useRouter()
  const { t, i18n } = useTranslation()
  const [feedback, setFeedback] = useState('')

  const validationMessages = useMemo(
    () => ({
      required: t('validation.required'),
      nameMin: t('validation.nameMin'),
      endAfterStart: t('validation.endAfterStart'),
      invalidDate: t('validation.invalidDate'),
      invalidDateLatam: t('validation.invalidDateLatam'),
      invalidDateUs: t('validation.invalidDateUs'),
      selectCountry: t('validation.selectCountry'),
      selectCity: t('validation.selectCity'),
      selectStatus: t('validation.selectStatus'),
      cityInvalidForCountry: t('validation.cityInvalidForCountry'),
    }),
    [t, i18n.language],
  )

  const rules = useMemo(
    () => getValidationRules(validationMessages),
    [validationMessages],
  )

  const {
    register,
    handleSubmit,
    watch,
    resetField,
    clearErrors,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<EventFormValues>({
    defaultValues: {
      name: '',
      address: '',
      country: '',
      city: '',
      producer: '',
      startDate: '',
      endDate: '',
      status: 'pending',
    },
  })

  const selectedCountry = watch('country')
  const cities = selectedCountry ? CITIES_BY_COUNTRY[selectedCountry] ?? [] : []
  const dateLocale = selectedCountry
    ? LOCALE_BY_COUNTRY[selectedCountry]
    : i18n.language === 'en'
      ? 'en-US'
      : 'es-CL'
  const dateHint = selectedCountry
    ? getDateFormatHint(selectedCountry, i18n.language)
    : ''

  function handleCountryChange(countryCode: string) {
    resetField('city')
    clearErrors()

    if (countryCode && LANGUAGE_BY_COUNTRY[countryCode]) {
      void i18n.changeLanguage(LANGUAGE_BY_COUNTRY[countryCode])
    }
  }

  async function onSubmit(values: EventFormValues) {
    setFeedback('')

    try {
      await createEvent(values)
      router.push('/eventos?created=1')
      router.refresh()
    } catch {
      setFeedback(t('events.errorCreate'))
    }
  }

  return (
    <form className="event-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">{t('form.name')}</label>
          <input id="name" {...register('name', rules.name)} />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>

        <div className="field">
          <label htmlFor="address">{t('form.address')}</label>
          <input id="address" {...register('address', rules.address)} />
          {errors.address && (
            <span className="field-error">{errors.address.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="country">{t('form.country')}</label>
          <select
            id="country"
            {...register('country', {
              ...rules.country,
              onChange: (event) => handleCountryChange(event.target.value),
            })}
          >
            <option value="">{t('form.selectCountry')}</option>
            {COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>
                {t(country.labelKey)}
              </option>
            ))}
          </select>
          {errors.country && (
            <span className="field-error">{errors.country.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="city">{t('form.city')}</label>
          <select id="city" {...register('city', rules.city)} disabled={!selectedCountry}>
            <option value="">{t('form.selectCity')}</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.city && <span className="field-error">{errors.city.message}</span>}
        </div>

        <div className="field">
          <label htmlFor="producer">{t('form.producer')}</label>
          <input
            id="producer"
            list="producer-options"
            {...register('producer', rules.producer)}
          />
          <datalist id="producer-options">
            {PRODUCERS.map((producer) => (
              <option key={producer} value={producer} />
            ))}
          </datalist>
          {errors.producer && (
            <span className="field-error">{errors.producer.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="startDate">{t('form.startDate')}</label>
          <input
            id="startDate"
            type="datetime-local"
            lang={dateLocale}
            {...register('startDate', {
              ...rules.startDate,
              onChange: () => {
                if (watch('endDate')) {
                  void trigger('endDate')
                }
              },
            })}
          />
          {dateHint && <span className="field-hint">{dateHint}</span>}
          {errors.startDate && (
            <span className="field-error">{errors.startDate.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="endDate">{t('form.endDate')}</label>
          <input
            id="endDate"
            type="datetime-local"
            lang={dateLocale}
            {...register('endDate', {
              ...rules.endDate,
              onChange: () => {
                if (watch('startDate')) {
                  void trigger('startDate')
                }
              },
            })}
          />
          {dateHint && <span className="field-hint">{dateHint}</span>}
          {errors.endDate && (
            <span className="field-error">{errors.endDate.message}</span>
          )}
        </div>

        <fieldset className="field field--full">
          <legend>{t('form.status')}</legend>
          <div className="radio-group">
            {STATUS_OPTIONS.map((status) => (
              <label key={status} className="radio-option">
                <input
                  type="radio"
                  value={status}
                  {...register('status', rules.status)}
                />
                <span>{t(`status.${status}`)}</span>
              </label>
            ))}
          </div>
          {errors.status && (
            <span className="field-error">{errors.status.message}</span>
          )}
        </fieldset>
      </div>

      {feedback && <p className="feedback feedback--error">{feedback}</p>}
      {Object.keys(errors).length > 0 && !feedback && (
        <p className="feedback feedback--error">{t('events.checkFields')}</p>
      )}

      <div className="form-actions">
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          {t('form.save')}
        </button>
        <button
          type="button"
          className="button button--ghost"
          onClick={() => router.push('/eventos')}
        >
          {t('form.cancel')}
        </button>
      </div>
    </form>
  )
}
