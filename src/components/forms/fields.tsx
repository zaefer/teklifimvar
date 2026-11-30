"use client";

import { createContext, use, useState } from "react";
import { ChevronDown, Paperclip, X } from "lucide-react";
import type { Option } from "@/lib/catalog";
import { MAX_FILES, MAX_FILE_SIZE as MAX_FILE } from "@/lib/upload-rules";
import { useDict } from "@/i18n/client";

export const FieldErrorsContext = createContext<Record<string, string>>({});

function useFieldError(name: string) {
  return use(FieldErrorsContext)[name];
}

export function ErrorText({ name }: { name: string }) {
  const error = useFieldError(name);
  if (!error) return null;
  return (
    <p className="mt-1.5 text-sm font-medium text-rose-600" id={`${name}-error`}>
      {error}
    </p>
  );
}

export function FormSection({ step, title, hint, children }: { step: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-slate-200 pt-6 first:border-t-0 first:pt-0">
      <legend className="flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-brand-300">{step}</span>
        <span className="text-base font-bold text-ink-900">{title}</span>
      </legend>
      {hint && <p className="mt-1 ml-10 text-sm text-slate-500">{hint}</p>}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

const inputBase =
  "block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-ink-900 shadow-sm placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40 focus:outline-none";
const inputError = "border-rose-400 focus:border-rose-500 focus:ring-rose-300/40";

export function Label({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink-800">
      {children}
      {optional && <OptionalTag />}
    </label>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  optional?: boolean;
  suffix?: string;
  full?: boolean;
  help?: string;
};

export function TextField({ name, label, optional, suffix, full, help, className, ...rest }: InputProps) {
  const error = useFieldError(name);
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <div className="relative">
        <input
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`${inputBase} ${error ? inputError : ""} ${suffix ? "pr-12" : ""} ${className ?? ""}`}
          {...rest}
        />
        {suffix && <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm text-slate-500">{suffix}</span>}
      </div>
      {help && !error && <p className="mt-1.5 text-xs text-slate-500">{help}</p>}
      <ErrorText name={name} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  optional,
  help,
  className,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string; label: string; optional?: boolean; help?: string }) {
  const error = useFieldError(name);
  return (
    <div className="sm:col-span-2">
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <textarea
        id={name}
        name={name}
        rows={4}
        aria-invalid={error ? true : undefined}
        className={`${inputBase} ${error ? inputError : ""} ${className ?? ""}`}
        {...rest}
      />
      {help && !error && <p className="mt-1.5 text-xs text-slate-500">{help}</p>}
      <ErrorText name={name} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  options,
  optional,
  placeholder,
  full,
  defaultValue,
}: {
  name: string;
  label: string;
  options: readonly (Option | string)[];
  optional?: boolean;
  placeholder?: string;
  full?: boolean;
  defaultValue?: string;
}) {
  const error = useFieldError(name);
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue ?? ""}
        aria-invalid={error ? true : undefined}
        className={`${inputBase} ${error ? inputError : ""} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%2364748b%22><path d=%22M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z%22/></svg>')] bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
      >
        {placeholder !== undefined && (
          <option value="" disabled={!optional}>
            {placeholder}
          </option>
        )}
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : o;
          return (
            <option key={opt.value || "_empty"} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
      <ErrorText name={name} />
    </div>
  );
}

/** Kart görünümlü seçenekler (radio veya checkbox). */
export function ChoiceCards({
  name,
  label,
  options,
  type = "radio",
  optional,
  columns = 2,
  help,
  defaultValue,
  onValueChange,
}: {
  name: string;
  label: string;
  options: Option[];
  type?: "radio" | "checkbox";
  optional?: boolean;
  columns?: 2 | 3;
  help?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}) {
  const error = useFieldError(name);
  return (
    <div className="sm:col-span-2" role="group" aria-labelledby={`${name}-label`}>
      <p id={`${name}-label`} className="mb-1.5 block text-sm font-semibold text-ink-800">
        {label}
        {optional && <OptionalTag />}
      </p>
      {help && <p className="-mt-0.5 mb-2 text-xs text-slate-500">{help}</p>}
      <div className={`grid gap-2.5 ${columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className={`group relative flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-3.5 shadow-sm transition hover:border-slate-400 has-checked:border-brand-500 has-checked:bg-brand-50 has-checked:ring-2 has-checked:ring-brand-500/40 ${
              error ? "border-rose-300" : "border-slate-300"
            }`}
          >
            <input
              type={type}
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value}
              onChange={onValueChange ? (e) => e.target.checked && onValueChange(o.value) : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 accent-brand-500"
            />
            <span>
              <span className="block text-sm font-semibold text-ink-900">{o.label}</span>
              {o.hint && <span className="mt-0.5 block text-xs text-slate-600">{o.hint}</span>}
            </span>
          </label>
        ))}
      </div>
      <ErrorText name={name} />
    </div>
  );
}

/**
 * İsteğe bağlı alanları kapalı bir bölümde toplar (form kısa görünsün).
 * İçindeki alanlardan birinde hata varsa kendiliğinden açılır. Kapalıyken de alanlar formla gönderilir.
 */
export function MoreDetails({ names, label, children }: { names: string[]; label: string; children: React.ReactNode }) {
  const errors = use(FieldErrorsContext);
  const hasError = names.some((n) => errors[n]);
  const [open, setOpen] = useState(false);
  return (
    <details
      open={open || hasError}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className="group rounded-xl border border-slate-200 bg-slate-50/70 sm:col-span-2"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-ink-800 hover:bg-slate-100/70 [&::-webkit-details-marker]:hidden">
        <span>
          {label}
          <OptionalTag />
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition group-open:rotate-180" aria-hidden />
      </summary>
      <div className="grid gap-5 border-t border-slate-200 p-4 sm:grid-cols-2">{children}</div>
    </details>
  );
}

export function CheckboxLine({ name, value = "on", children, required }: { name: string; value?: string; children: React.ReactNode; required?: boolean }) {
  const error = useFieldError(name);
  return (
    <div className="sm:col-span-2">
      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
        <input type="checkbox" name={name} value={value} required={required} className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-brand-500" />
        <span>{children}</span>
      </label>
      <ErrorText name={name} />
    </div>
  );
}


export function FileField({
  name,
  label,
  accept,
  help,
  optional = true,
  multiple = true,
}: {
  name: string;
  label: string;
  accept: string;
  help?: string;
  optional?: boolean;
  multiple?: boolean;
}) {
  const error = useFieldError(name);
  const tf = useDict().form.file;
  const [files, setFiles] = useState<File[]>([]);
  const [localError, setLocalError] = useState<string | null>(null);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const list = Array.from(e.target.files ?? []);
    let err: string | null = null;
    if (list.length > MAX_FILES) err = tf.tooMany(MAX_FILES);
    const big = list.find((f) => f.size > MAX_FILE);
    if (big) err = tf.tooBig(big.name);
    if (err) {
      e.target.value = "";
      setFiles([]);
    } else {
      setFiles(list);
    }
    setLocalError(err);
  }

  return (
    <div className="sm:col-span-2">
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <label
        htmlFor={name}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center hover:border-brand-500 hover:bg-brand-50/50"
      >
        <Paperclip className="h-6 w-6 text-slate-400" aria-hidden />
        <span className="mt-2 text-sm font-semibold text-ink-800">{tf.choose}</span>
        <span className="mt-1 text-xs text-slate-500">{help}</span>
        <input id={name} name={name} type="file" multiple={multiple} accept={accept} onChange={onChange} className="sr-only" />
      </label>
      {files.length > 0 && (
        <ul className="mt-2 space-y-1">
          {files.map((f) => (
            <li key={f.name + f.size} className="flex items-center gap-2 text-sm text-slate-700">
              <Paperclip className="h-3.5 w-3.5 text-slate-400" aria-hidden />
              <span className="truncate">{f.name}</span>
              <span className="text-xs text-slate-400">{(f.size / 1024 / 1024).toFixed(1)} MB</span>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                const input = document.getElementById(name) as HTMLInputElement | null;
                if (input) input.value = "";
                setFiles([]);
              }}
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-ink-800"
            >
              <X className="h-3 w-3" aria-hidden /> {tf.clear}
            </button>
          </li>
        </ul>
      )}
      {(localError || error) && <p className="mt-1.5 text-sm font-medium text-rose-600">{localError || error}</p>}
    </div>
  );
}

function OptionalTag() {
  return <span className="ml-1 font-normal text-slate-500">{useDict().form.optional}</span>;
}
