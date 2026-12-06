import React from "react";
import UserCard from "./UserCard";
import { Loader2, Users } from "lucide-react";

const UserList = ({
  openEditDialog,
  deletingId,
  isLoading,
  users,
  onDelete,
}) => {
  // 1. Загрузка
  if (isLoading) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 py-16 text-slate-400"
      >
        <Loader2 className="text-bgPrimary size-8 animate-spin" />
        <p className="text-sm font-medium">Loading...</p>
      </div>
    );
  }

  // 2. Список пуст
  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center">
        <Users className="size-12 text-slate-300" />
        <p className="text-lg font-semibold text-slate-600">No people yet</p>
        <p className="text-sm text-slate-400">
          Click "Add Person" to create the first one
        </p>
      </div>
    );
  }

  // 3. Список
  return (
    <section className="mx-auto mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
      {users.map((el) => (
        <UserCard
          key={el.id}
          {...el}
          user={el}
          openEditDialog={openEditDialog}
          isDeleting={deletingId === el.id}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
};

export default UserList;
