"use client";

import { useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { services } from "@/content/services";
import { contactSchema, newsletterSchema } from "@/content/form-validation";

function usePreviewValidation() {
  const panel = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  function validate(schema: {
    safeParse: (input: unknown) =>
      | { success: true }
      | {
          success: false;
          error: {
            issues: readonly {
              path: readonly PropertyKey[];
              message: string;
            }[];
          };
        };
  }) {
    const controls = panel.current?.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >("[data-field]");
    if (!controls) return;
    const values = Object.fromEntries(
      [...controls].map((control) => [
        control.dataset.field,
        control instanceof HTMLInputElement && control.type === "checkbox"
          ? control.checked
          : control.value,
      ]),
    );
    const result = schema.safeParse(values);
    const fieldErrors = result.success
      ? {}
      : Object.fromEntries(
          result.error.issues.map((issue) => [
            String(issue.path[0]),
            issue.message,
          ]),
        );
    setErrors(fieldErrors);
    setChecked(result.success);
    [...controls]
      .find(
        (control) =>
          control.dataset.field &&
          Object.hasOwn(fieldErrors, control.dataset.field),
      )
      ?.focus();
  }
  return { panel, errors, checked, validate };
}

export function ContactForm({
  initialService = "",
}: {
  initialService?: string;
}) {
  const t = useTranslations("form");
  const h = useTranslations("home");
  const locale = useLocale();
  const id = useId();
  const { panel, errors, checked, validate } = usePreviewValidation();
  function field(name: string) {
    return {
      id: id + name,
      "data-field": name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? id + name + "-error" : undefined,
    };
  }
  function error(name: string) {
    return (
      errors[name] && (
        <span className="field-error" id={id + name + "-error"} role="alert">
          {t(errors[name])}
        </span>
      )
    );
  }
  return (
    <div ref={panel} autoCapitalize="off">
      <p className="form-notice" id={id + "notice"}>
        {h("formUnavailable")}
      </p>
      <div className="form-grid">
        <label>
          {t("name")}
          <input
            {...field("name")}
            required
            maxLength={120}
            autoComplete="off"
            placeholder={t("name")}
          />
          {error("name")}
        </label>
        <label>
          {t("email")}
          <input
            {...field("email")}
            required
            type="email"
            autoComplete="off"
            placeholder="nome@example.com"
          />
          {error("email")}
        </label>
        <label>
          {t("phone")}
          <input
            {...field("phone")}
            required
            type="tel"
            autoComplete="off"
            placeholder="+351 900 000 000"
          />
          {error("phone")}
        </label>
        <label>
          {t("nif")}
          <input
            {...field("nif")}
            inputMode="numeric"
            maxLength={9}
            autoComplete="off"
          />
          {error("nif")}
        </label>
        <label>
          {t("service")}
          <select {...field("service")} required defaultValue={initialService}>
            <option value="">{t("select")}</option>
            {services.map((service) => (
              <option value={service.slug} key={service.slug}>
                {locale === "en" ? service.en : service.pt}
              </option>
            ))}
            <option value="other">{t("other")}</option>
          </select>
          {error("service")}
        </label>
        <label>
          {t("request")}
          <select {...field("request")} required defaultValue="">
            <option value="">{t("select")}</option>
            <option value="new">{t("new")}</option>
            <option value="existing">{t("existing")}</option>
          </select>
          {error("request")}
        </label>
        <label className="form-message">
          {t("message")}
          <textarea
            {...field("message")}
            rows={3}
            maxLength={2500}
            autoComplete="off"
          />
          {error("message")}
        </label>
      </div>
      <button
        className="button button-orange"
        type="button"
        aria-describedby={id + "notice"}
        onClick={() => validate(contactSchema)}
      >
        {t("validate")}
      </button>
      <p className="form-notice" role="status">
        {checked && t("validPreview")}
      </p>
    </div>
  );
}

export function NewsletterForm() {
  const id = useId();
  const t = useTranslations("form");
  const h = useTranslations("home");
  const { panel, errors, checked, validate } = usePreviewValidation();
  return (
    <div ref={panel} className="newsletter-ui">
      <small id={id + "notice"}>{h("newsletterUnavailable")}</small>
      <label htmlFor={id + "email"}>{t("email")}</label>
      <div>
        <input
          id={id + "email"}
          type="email"
          data-field="email"
          required
          autoComplete="off"
          placeholder="nome@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? id + "email-error" : undefined}
        />
        <button
          type="button"
          aria-label={t("validate")}
          aria-describedby={id + "notice"}
          onClick={() => validate(newsletterSchema)}
        >
          →
        </button>
      </div>
      {errors.email && (
        <small id={id + "email-error"} role="alert">
          {t(errors.email)}
        </small>
      )}
      <label className="newsletter-consent">
        <input
          type="checkbox"
          data-field="consent"
          required
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? id + "consent-error" : undefined}
        />
        {t("consent")}
      </label>
      {errors.consent && (
        <small id={id + "consent-error"} role="alert">
          {t(errors.consent)}
        </small>
      )}
      <small role="status">{checked && t("validPreview")}</small>
    </div>
  );
}
