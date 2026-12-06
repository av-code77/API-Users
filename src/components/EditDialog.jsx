import React, { useRef, useState } from "react";
import { validation, AGE_MIN, AGE_MAX } from "../utils/validation";
import { Loader2 } from "lucide-react";

const baseInput =
  "h-11 w-full min-w-0 rounded-xl border px-3 text-sm transition-colors outline-none placeholder:text-slate-400 focus:ring-2";

const inputClass = (hasError) =>
  `${baseInput} ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
      : "border-slate-300 focus:border-[#6545E8] focus:ring-[#6545E8]/15"
  }`;

const FieldError = ({ id, message }) =>
  message ? (
    <p id={id} role="alert" className="text-xs font-medium text-red-600">
      {message}
    </p>
  ) : null;

const EditDialog = ({ editDialog, onEdit, person, isLoading }) => {
  const editFormRef = useRef(null);
  const [errors, setErrors] = useState({});

  const closeEditDialog = () => {
    editDialog.current?.close();
    editFormRef.current?.reset();
    setErrors({});
  };

  const clearFieldError = (e) => {
    const { name } = e.target;

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleEdit = async (e) => {
    e.preventDefault();

    const values = Object.fromEntries(new FormData(e.target));

    const validationErrors = validation(values);
    setErrors(validationErrors);

    const firstInvalid = Object.keys(validationErrors)[0];

    if (firstInvalid) {
      e.target.elements[firstInvalid]?.focus();
      return;
    }

    const editUser = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      age: Number(values.age),
      status: values.status === "true",
    };

    const saved = await onEdit(person.id, editUser);

    if (saved) {
      closeEditDialog();
    }
  };

  if (!person) return null;

  return (
    <div>
      <dialog
        ref={editDialog}
        aria-labelledby="edit-dialog-title"
        className="m-auto w-[calc(100%-32px)] max-w-[440px] translate-y-1 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 opacity-0 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.25)] transition-[opacity,translate,overlay,display] [transition-behavior:allow-discrete] duration-200 ease-out backdrop:bg-[rgba(15,23,42,0.5)] backdrop:backdrop-blur-[3px] backdrop:transition-[background,backdrop-filter] backdrop:duration-200 open:translate-y-0 open:opacity-100 [&[open]]:starting:translate-y-1 [&[open]]:starting:opacity-0"
      >
        <form
          noValidate
          ref={editFormRef}
          key={person.id}
          onSubmit={handleEdit}
          className="relative flex flex-col gap-5"
        >
          <button
            type="button"
            onClick={closeEditDialog}
            aria-label="Close dialog"
            className="absolute top-0 right-0 grid size-9 place-content-center rounded-lg text-2xl text-slate-700 transition-colors hover:bg-slate-100"
          >
            &times;
          </button>

          <h2
            id="edit-dialog-title"
            className="pr-10 text-[22px] font-bold tracking-tight text-[#191936]"
          >
            Edit Person
          </h2>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="edit-name"
              className="text-sm font-semibold text-[#191936]"
            >
              Name <span className="text-red-500">*</span>
            </label>

            <input
              id="edit-name"
              defaultValue={person.name}
              name="name"
              type="text"
              required
              onChange={clearFieldError}
              placeholder="Enter full name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "edit-name-error" : undefined}
              className={inputClass(errors.name)}
            />

            <FieldError id="edit-name-error" message={errors.name} />
          </div>

          {/* Age + Email */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor="edit-age"
                className="text-sm font-semibold text-[#191936]"
              >
                Age <span className="text-red-500">*</span>
              </label>

              <input
                id="edit-age"
                name="age"
                type="number"
                required
                min={AGE_MIN}
                max={AGE_MAX}
                step="1"
                defaultValue={person.age}
                onChange={clearFieldError}
                placeholder="Enter age"
                aria-invalid={!!errors.age}
                aria-describedby={errors.age ? "edit-age-error" : undefined}
                className={inputClass(errors.age)}
              />

              <FieldError id="edit-age-error" message={errors.age} />
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor="edit-email"
                className="text-sm font-semibold text-[#191936]"
              >
                Email <span className="text-red-500">*</span>
              </label>

              <input
                id="edit-email"
                name="email"
                type="email"
                defaultValue={person.email}
                required
                onChange={clearFieldError}
                placeholder="Enter email address"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "edit-email-error" : undefined}
                className={inputClass(errors.email)}
              />

              <FieldError id="edit-email-error" message={errors.email} />
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[#191936]">Status</span>

            <div className="grid w-full grid-cols-2">
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="true"
                  defaultChecked={person.status === true}
                  className="peer sr-only"
                />

                <span className="flex h-10 items-center justify-center rounded-l-xl border border-slate-300 text-sm font-semibold transition-colors peer-checked:border-[#A9E3BF] peer-checked:bg-[#B5E9C8] peer-checked:text-[#176B3C]">
                  Active
                </span>
              </label>

              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="false"
                  defaultChecked={person.status === false}
                  className="peer sr-only"
                />

                <span className="flex h-10 items-center justify-center rounded-r-xl border border-l-0 border-slate-300 text-sm font-semibold transition-colors peer-checked:border-[#A9E3BF] peer-checked:bg-[#B5E9C8] peer-checked:text-[#176B3C]">
                  Inactive
                </span>
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-1 flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={closeEditDialog}
              disabled={isLoading}
              className="h-11 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#6545E8] px-6 text-sm font-semibold text-white shadow-sm transition duration-200 enabled:cursor-pointer enabled:hover:bg-[#5638D0] enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
};

export default EditDialog;
