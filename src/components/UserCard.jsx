import React, { useEffect, useState } from "react";
import { AlertTriangle, Loader2, Pencil, Trash2 } from "lucide-react";

const UserCard = (props) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (confirmDelete === false) return;

    const timer = setTimeout(() => {
      setConfirmDelete(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [confirmDelete]);

  const deleteUser = (id) => {
    if (confirmDelete) {
      props.onDelete(id);
      setConfirmDelete(false);
    } else {
      setConfirmDelete(true);
    }
  };
  return (
    <article className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:gap-6 sm:p-5">
      <img
        src={props.avatar}
        alt={props.name}
        className="size-20 shrink-0 rounded-full object-cover sm:size-28"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="truncate text-lg font-bold text-[#191936] sm:text-xl">
          {props.name}
        </h2>
        <p className="truncate text-sm text-gray-500 sm:text-base">
          {props.email}
        </p>
        <p className="text-sm text-gray-500 sm:text-base">{props.age} years</p>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
              props.status
                ? "bg-bgGreen text-textGreen"
                : "bg-bgGray text-textGray"
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${
                props.status ? "bg-textGreen" : "bg-textGray"
              }`}
            />
            {props.status ? "Active" : "Inactive"}
          </span>

          <div className="ml-auto flex items-center gap-2">
            <button
              disabled={props.isDeleting}
              onClick={() => props.openEditDialog(props.user)}
              type="button"
              className="group bg-bgSlowPurple text-textPurple hover:bg-textPurple flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:text-white hover:shadow-md focus-visible:ring-4 focus-visible:ring-purple-200 focus-visible:outline-none active:translate-y-0 active:scale-95"
            >
              <Pencil className="size-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => deleteUser(props.id)}
              disabled={props.isDeleting}
              aria-live="polite"
              aria-busy={props.isDeleting}
              className={`group flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-4 focus-visible:ring-red-200 focus-visible:outline-none enabled:hover:-translate-y-0.5 enabled:hover:shadow-md enabled:active:translate-y-0 enabled:active:scale-95 disabled:cursor-not-allowed ${
                props.isDeleting
                  ? "bg-bgRed text-textRed opacity-70"
                  : confirmDelete
                    ? "bg-textRed text-white shadow-md shadow-red-300/50"
                    : "bg-bgRed text-textRed enabled:hover:bg-textRed enabled:hover:text-white"
              }`}
            >
              {props.isDeleting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Deleting...
                </>
              ) : confirmDelete ? (
                <>
                  <AlertTriangle className="size-4 animate-pulse" />
                  Sure?
                </>
              ) : (
                <>
                  <Trash2 className="size-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                  Delete
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default UserCard;
