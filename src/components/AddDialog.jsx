import { Loader2 } from "lucide-react";
import React, { useRef } from "react";

const AddDialog = ({ addDialog, onAdd, isLoading }) => {
  const addFormRef = useRef(null);

  const closeAddDialog = () => {
    addDialog.current?.close();
    addFormRef.current?.reset();
  };

  const handleSubmitUser = async (e) => {
    e.preventDefault();

    const values = Object.fromEntries(new FormData(e.target));

    const newUser = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      age: Number(values.age),
      status: values.status === "true",
    };

    const saved = await onAdd(newUser);

    if (saved) closeAddDialog();
  };

  return (
    <div>
      <dialog
        ref={addDialog}
        aria-labelledby="add-dialog-title"
        className="m-auto w-[calc(100%-32px)] max-w-[440px] translate-y-1 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 opacity-0 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.25)] transition-[opacity,translate,overlay,display] [transition-behavior:allow-discrete] duration-200 ease-out backdrop:bg-[rgba(15,23,42,0.5)] backdrop:backdrop-blur-[3px] backdrop:transition-[background,backdrop-filter] backdrop:duration-200 open:translate-y-0 open:opacity-100 [&[open]]:starting:translate-y-1 [&[open]]:starting:opacity-0"
      >
        <form
          ref={addFormRef}
          onSubmit={handleSubmitUser}
          className="relative flex flex-col gap-5"
        >
          <button
            type="button"
            onClick={closeAddDialog}
            aria-label="Close dialog"
            className="absolute top-0 right-0 grid size-9 place-content-center rounded-lg text-2xl text-slate-700 transition-colors hover:bg-slate-100"
          >
            &times;
          </button>

          <h2
            id="add-dialog-title"
            className="pr-10 text-[22px] font-bold tracking-tight text-[#191936]"
          >
            Add New Person
          </h2>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-[#191936]">
              Name <span className="text-red-500">*</span>
            </label>

            <input
              name="name"
              type="text"
              required
              placeholder="Enter full name"
              className="h-11 rounded-xl border border-slate-300 px-3 text-sm transition-colors outline-none placeholder:text-slate-400 focus:border-[#6545E8] focus:ring-2 focus:ring-[#6545E8]/15"
            />

            {/* Здесь позже будет ошибка валидации */}
          </div>

          {/* Age + Email */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex min-w-0 flex-col gap-2">
              <label className="text-sm font-semibold text-[#191936]">
                Age <span className="text-red-500">*</span>
              </label>

              <input
                name="age"
                type="number"
                required
                min="1"
                max="100"
                placeholder="Enter age"
                className="h-11 min-w-0 rounded-xl border border-slate-300 px-3 text-sm transition-colors outline-none placeholder:text-slate-400 focus:border-[#6545E8] focus:ring-2 focus:ring-[#6545E8]/15"
              />

              {/* Здесь позже будет ошибка валидации */}
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <label className="text-sm font-semibold text-[#191936]">
                Email <span className="text-red-500">*</span>
              </label>

              <input
                name="email"
                type="email"
                required
                placeholder="Enter email address"
                className="h-11 min-w-0 rounded-xl border border-slate-300 px-3 text-sm transition-colors outline-none placeholder:text-slate-400 focus:border-[#6545E8] focus:ring-2 focus:ring-[#6545E8]/15"
              />

              {/* Здесь позже будет ошибка валидации */}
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
                  defaultChecked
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
              onClick={closeAddDialog}
              className="h-11 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.97]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="flex h-11 items-center justify-center gap-[8px] rounded-xl bg-[#6545E8] px-6 text-sm font-semibold text-white shadow-sm transition duration-200 enabled:cursor-pointer enabled:hover:bg-[#5638D0] enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Adding...
                </>
              ) : (
                "Add Person"
              )}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
};

export default AddDialog;
