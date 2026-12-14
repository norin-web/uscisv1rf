import { useState, type FormEvent } from "react";
import { site } from "../content/site";
import Btn from "./Btn";

type Field = {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  options?: string[];
  required?: boolean;
  auto?: string;
  placeholder?: string;
};

export default function MailForm({
  subject,
  fields,
  submit,
}: {
  subject: string;
  fields: Field[];
  submit: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const check = (f: Field, v = values[f.name] ?? "") => {
    if (f.required && !v.trim()) return `Please enter ${f.label.toLowerCase()}.`;
    if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v))
      return "Check the email address format.";
    return "";
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    fields.forEach((f) => {
      const m = check(f);
      if (m) next[f.name] = m;
    });
    setErrors(next);
    const first = fields.find((f) => next[f.name]);
    if (first) {
      document.getElementById(`f-${first.name}`)?.focus();
      return;
    }
    const body = fields
      .map((f) => `${f.label}: ${values[f.name] ?? ""}`)
      .join("\n\n");
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="mail-form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          placeholder: f.placeholder,
          "aria-invalid": !!errors[f.name],
          "aria-describedby": errors[f.name] ? `${id}-err` : undefined,
          onChange: (e: { target: { value: string } }) =>
            setValues({ ...values, [f.name]: e.target.value }),
          onBlur: () => setErrors({ ...errors, [f.name]: check(f) }),
        };
        return (
          <div className="mail-field" key={f.name}>
            <label htmlFor={id}>
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            {f.textarea ? (
              <textarea {...common} rows={5} />
            ) : f.options ? (
              <select {...common}>
                <option value="">Choose a topic…</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input {...common} type={f.type ?? "text"} autoComplete={f.auto} />
            )}
            {errors[f.name] && (
              <span className="mail-err" id={`${id}-err`} role="alert">
                {errors[f.name]}
              </span>
            )}
          </div>
        );
      })}
      <div className="mail-actions">
        <Btn type="submit" variant="primary">
          {submit}
        </Btn>
        <span className="mail-note">
          Opens your mail app for{" "}
          <a className="text-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </span>
      </div>
      {sent && (
        <p className="mail-ok" role="status">
          Your mail app should open with the message pre-filled. You can also
          write directly to {site.email}.
        </p>
      )}
    </form>
  );
}
