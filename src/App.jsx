import React, { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import AddDialog from "./components/AddDialog";
import { addUser, deleteUser, editUser, getUsers } from "./data/request";
import UserList from "./components/UserList";
import Pagination from "./components/Pagination";
import EditDialog from "./components/EditDialog";

const App = () => {
  const [data, setData] = useState([]);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [addIsLoading, setAddIsLoading] = useState(false);
  const [editIsLoading, setEditIsLoading] = useState(false);
  const [deleteIsLoading, setDeleteIsLoading] = useState(null);
  const [editPerson, setEditPerson] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 4;
  const startIndex = (currentPage - 1) * userPerPage;

  const visibleUsers = data.slice(startIndex, startIndex + userPerPage);
  const totalPage = Math.ceil(data.length / userPerPage);

  const addDialog = useRef(null);
  const openAddDialog = () => {
    addDialog.current?.showModal();
  };
  const editDialog = useRef(null);
  const openEditDialog = (person) => {
    setEditPerson(person);
  };

  useEffect(() => {
    if (editPerson) {
      editDialog.current?.showModal();
    }
  }, [editPerson]);

  useEffect(() => {
    const getApi = async () => {
      try {
        const res = await getUsers();
        setData(res);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoadingUser(false);
      }
    };
    getApi();
  }, []);

  const handleAddUser = async (user) => {
    setAddIsLoading(true);

    try {
      const res = await addUser(user);

      setCurrentPage(Math.ceil((data.length + 1) / userPerPage));
      setData((prev) => [...prev, res]);

      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setAddIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleteIsLoading(id);
    try {
      await deleteUser(id);

      const updated = data.filter((el) => el.id !== id);
      const newTotalPage = Math.max(1, Math.ceil(updated.length / userPerPage));

      setData(updated);

      if (currentPage > newTotalPage) setCurrentPage(newTotalPage);
    } catch (error) {
      console.error(error);
    } finally {
      setDeleteIsLoading(null);
    }
  };

  const handleEdit = async (id, user) => {
    setEditIsLoading(true);
    try {
      await editUser(id, user);

      setData((prev) =>
        prev.map((el) => (el.id === id ? { ...el, ...user } : el)),
      );

      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      setEditIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <Header openDialog={openAddDialog} />
        <AddDialog
          addDialog={addDialog}
          isLoading={addIsLoading}
          onAdd={handleAddUser}
        />
        <EditDialog
          isLoading={editIsLoading}
          editDialog={editDialog}
          onEdit={handleEdit}
          person={editPerson}
        />
        <main>
          <UserList
            isLoading={isLoadingUser}
            users={visibleUsers}
            openEditDialog={openEditDialog}
            deletingId={deleteIsLoading}
            onDelete={handleDelete}
          />
          <Pagination
            setCurrent={setCurrentPage}
            current={currentPage}
            totalPage={totalPage}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
